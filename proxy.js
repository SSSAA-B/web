import { NextResponse } from 'next/server';

// Runs before every page. It stamps the request so the page can prove the proxy ran.
export function proxy(request) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-proxy-saw', new Date().toISOString());
  const res = NextResponse.next({ request: { headers: requestHeaders } });
  res.headers.set('x-hello-from', 'amplify-proxy');
  return res;
}

// Only the routes that show the proxy run it. Static pages skip it and are served straight from the CDN.
export const config = { matcher: ['/', '/api/live'] };
