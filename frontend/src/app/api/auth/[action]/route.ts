import { NextRequest, NextResponse } from 'next/server';

const refreshCookieName = 'family_tree_refresh';
const refreshLifetimeSeconds = 30 * 24 * 60 * 60;
const backendBaseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:9999/api/v1').replace(/\/$/, '');

function cookieOptions() {
    return {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax' as const,
        path: '/api/auth',
        maxAge: refreshLifetimeSeconds,
    };
}

export async function POST(request: NextRequest, context: { params: Promise<{ action: string }> }) {
    const origin = request.headers.get('origin');
    if (origin && origin !== request.nextUrl.origin) {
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
        const upstream = await fetch(`${backendBaseUrl}/auth/${action}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
            cache: 'no-store',
        });
        const payload = (await upstream.json().catch(() => ({}))) as Record<string, unknown>;

        if (action === 'logout') {
            const response = NextResponse.json({ success: true });
            response.cookies.set(refreshCookieName, '', { ...cookieOptions(), maxAge: 0 });
            return response;
        }

        if (!upstream.ok) {
            const response = NextResponse.json(payload, { status: upstream.status });
            if (action === 'refresh' && upstream.status === 401) {
                response.cookies.set(refreshCookieName, '', { ...cookieOptions(), maxAge: 0 });
            }
            return response;
        }

        const { refresh_token: refreshToken, ...publicPayload } = payload;
        const response = NextResponse.json(publicPayload, { status: upstream.status });
        if (typeof refreshToken === 'string') {
            response.cookies.set(refreshCookieName, refreshToken, cookieOptions());
        }
        return response;
    } catch {
        if (action === 'logout') {
            const response = NextResponse.json({ success: true });
            response.cookies.set(refreshCookieName, '', { ...cookieOptions(), maxAge: 0 });
            return response;
        }
        return NextResponse.json({ message: 'Authentication service is unavailable.' }, { status: 502 });
    }
}
