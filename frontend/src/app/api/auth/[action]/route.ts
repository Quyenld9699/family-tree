import { NextRequest, NextResponse } from 'next/server';

const accessCookieName = 'family_tree_access';
const refreshCookieName = 'family_tree_refresh';
const refreshLifetimeSeconds = 30 * 24 * 60 * 60;
const accessLifetimeFallbackSeconds = 15 * 60;
const backendBaseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:9999/api/v1').replace(/\/$/, '');

type BackendAuthPayload = Record<string, unknown> & {
    access_token?: string;
    refresh_token?: string;
    role?: string;
    user?: Record<string, unknown>;
};

function cookieOptions(maxAge: number) {
    return {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax' as const,
        path: '/',
        maxAge,
    };
}

function readAccessClaims(token: string): Record<string, unknown> {
    try {
        const encodedPayload = token.split('.')[1];
        if (!encodedPayload) return {};
        return JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8')) as Record<string, unknown>;
    } catch {
        return {};
    }
}

function accessLifetime(token: string): number {
    const expiration = readAccessClaims(token).exp;
    if (typeof expiration !== 'number') return accessLifetimeFallbackSeconds;
    return Math.max(1, Math.min(accessLifetimeFallbackSeconds, expiration - Math.floor(Date.now() / 1000)));
}

function safeUser(payload: BackendAuthPayload, accessToken: string) {
    const claims = readAccessClaims(accessToken);
    const user = payload.user || {};
    const role = payload.role || user.role || claims.role;
    const userId = user.userId || user._id || claims.sub;
    const username = user.username || user.name || claims.username;
    if (typeof role !== 'string' || typeof userId !== 'string' || typeof username !== 'string') return null;
    return { userId, username, role };
}

function clearAuthCookies(response: NextResponse) {
    response.cookies.set(accessCookieName, '', cookieOptions(0));
    response.cookies.set(refreshCookieName, '', cookieOptions(0));
}

export async function POST(request: NextRequest, context: { params: Promise<{ action: string }> }) {
    const origin = request.headers.get('origin');
    if (origin !== request.nextUrl.origin) {
        return NextResponse.json({ message: 'Cross-origin request rejected.' }, { status: 403 });
    }

    const { action } = await context.params;
    if (!['login', 'login-guest', 'refresh', 'logout'].includes(action)) {
        return NextResponse.json({ message: 'Unknown authentication action.' }, { status: 404 });
    }

    let body: Record<string, unknown> = {};
    if (action === 'login' || action === 'login-guest') {
        try {
            body = await request.json();
        } catch {
            return NextResponse.json({ message: 'Invalid request body.' }, { status: 400 });
        }
    } else {
        const refreshToken = request.cookies.get(refreshCookieName)?.value;
        if (action === 'refresh' && !refreshToken) {
            return NextResponse.json({ message: 'Refresh session is missing.' }, { status: 401 });
        }
        body = { refresh_token: refreshToken };
    }

    try {
        const upstreamHeaders = new Headers({ 'Content-Type': 'application/json' });
        const forwardedFor = request.headers.get('x-forwarded-for');
        if (forwardedFor) upstreamHeaders.set('x-forwarded-for', forwardedFor);

        const upstream = await fetch(`${backendBaseUrl}/auth/${action}`, {
            method: 'POST',
            headers: upstreamHeaders,
            body: JSON.stringify(body),
            cache: 'no-store',
        });
        const payload = (await upstream.json().catch(() => ({}))) as BackendAuthPayload;

        if (action === 'logout') {
            const response = NextResponse.json({ success: true });
            clearAuthCookies(response);
            return response;
        }

        if (!upstream.ok) {
            const response = NextResponse.json(payload, { status: upstream.status });
            if (action === 'refresh' && upstream.status === 401) clearAuthCookies(response);
            return response;
        }

        const accessToken = payload.access_token;
        const refreshToken = payload.refresh_token;
        if (typeof accessToken !== 'string' || typeof refreshToken !== 'string') {
            return NextResponse.json({ message: 'Authentication response did not include a session.' }, { status: 502 });
        }

        const user = safeUser(payload, accessToken);
        if (!user) {
            return NextResponse.json({ message: 'Authentication response did not include user details.' }, { status: 502 });
        }

        const response = NextResponse.json({ user }, { status: upstream.status });
        response.cookies.set(accessCookieName, accessToken, cookieOptions(accessLifetime(accessToken)));
        response.cookies.set(refreshCookieName, refreshToken, cookieOptions(refreshLifetimeSeconds));
        return response;
    } catch {
        if (action === 'logout') {
            const response = NextResponse.json({ success: true });
            clearAuthCookies(response);
            return response;
        }
        return NextResponse.json({ message: 'Authentication service is unavailable.' }, { status: 502 });
    }
}
