import { updateSession } from '@/lib/supabase/middleware';
import { type NextRequest, NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  // Refresh Supabase session for admin routes and admin API routes
  const path = request.nextUrl.pathname;
  if (path.startsWith('/admin') || path.startsWith('/api/admin')) {
    return await updateSession(request);
  }
  
  // Temporarily pause public pages and intake; keep admin and service worker available.
  if (path === '/sw.js' || path === '/manifest.json' || path === '/privacy' || path === '/privacy/' || path === '/terms' || path === '/terms/') return NextResponse.next();
  if (path.startsWith('/api/')) return NextResponse.json({ error: 'Temporarily paused' }, { status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '86400' } });
  return new NextResponse(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>EcuaCasa</title><style>body{margin:0;background:#f7f8f6;color:#24332b;font:17px/1.6 system-ui,sans-serif}main{max-width:42rem;margin:12vh auto;padding:2rem}h1{font-size:2.4rem;margin-bottom:1rem}section{margin-top:2rem}h2{font-size:1.25rem}a{color:#315b46}</style></head><body><main><h1>EcuaCasa</h1><h2>Servicio temporalmente en pausa</h2><p>El directorio y las solicitudes de servicios están temporalmente en pausa. No estamos aceptando nuevas solicitudes de servicios.</p><section lang="en"><h2>Service temporarily paused</h2><p>The directory and service requests are temporarily paused. We are not accepting new service requests.</p></section><p><a href="/privacy">Política de privacidad / Privacy</a> · <a href="/terms">Términos / Terms</a></p></main></body></html>`, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '86400' } });
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|sitemap\\.xml|robots\\.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|xml)$).*)',
  ],
};
