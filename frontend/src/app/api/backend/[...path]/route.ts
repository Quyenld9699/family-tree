import { NextRequest, NextResponse } from 'next/server';

const accessCookieName = 'family_tree_access';
const backendBaseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:9999/api/v1').replace(/\/$/, '');
const bodylessMethods = new Set(['GET', 'HEAD']);

async function proxyBackendRequest(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
    const method = request.method.toUpperCase();
    if (!bodylessMethods.has(method)) {
        const origin = request.headers.get('origin');
        let refererOrigin: string | null = null;
        const referer = request.headers.get('referer');
        if (referer) {
            try {
                refererOrigin = new URL(referer).origin;
            } catch {
                refererOrigin = null;
            }
        }
        if ((origin || refererOrigin) !== request.nextUrl.origin) {
            return NextResponse.json({ message: 'Cross-origin request rejected.' }, { status: 403 });
        }
    }

    const { path } = await context.params;
    const upstreamPath = path.map((segment) => encodeURIComponent(segment)).join('/');
    const upstreamUrl = `${backendBaseUrl}/${upstreamPath}${request.nextUrl.search}`;
    const headers = new Headers();
    const contentType = request.headers.get('content-type');
    const accept = request.headers.get('accept');
    if (contentType) headers.set('content-type', contentType);
    if (accept) headers.set('accept', accept);

    const accessToken = request.cookies.get(accessCookieName)?.value;
    if (accessToken) headers.set('authorization', `Bearer ${accessToken}`);

    try {
        const body = bodylessMethods.has(method) ? undefined : await request.arrayBuffer();
        const upstream = await fetch(upstreamUrl, {
            method,
            headers,
            body: body && body.byteLength > 0 ? body : undefined,
            cache: 'no-store',
        });
        const responseHeaders = new Headers({ 'cache-control': 'no-store' });
        for (const headerName of ['content-type', 'content-disposition']) {
            const value = upstream.headers.get(headerName);
            if (value) responseHeaders.set(headerName, value);
        }
        const responseBody = method === 'HEAD' ? null : await upstream.arrayBuffer();
        return new NextResponse(responseBody && responseBody.byteLength > 0 ? responseBody : null, {
            status: upstream.status,
            headers: responseHeaders,
        });
    } catch {
        return NextResponse.json({ message: 'Backend service is unavailable.' }, { status: 502 });
    }
}

export const GET = proxyBackendRequest;
export const HEAD = proxyBackendRequest;
export const POST = proxyBackendRequest;
export const PUT = proxyBackendRequest;
export const PATCH = proxyBackendRequest;
export const DELETE = proxyBackendRequest;
