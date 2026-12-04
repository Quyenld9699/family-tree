import { NextRequest, NextResponse } from 'next/server';

const accessCookieName = 'family_tree_access';
const refreshCookieName = 'family_tree_refresh';

export function proxy(request: NextRequest) {
    // Optimistic navigation check only. NestJS still validates the JWT, session, and role per API request.
    const hasSessionCookie = request.cookies.has(accessCookieName) || request.cookies.has(refreshCookieName);
    if (hasSessionCookie) return NextResponse.next();

    return NextResponse.redirect(new URL('/', request.url));
}

export const config = {
    matcher: ['/persons/:path*', '/gallery/:path*'],
};
