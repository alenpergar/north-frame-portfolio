import { NextResponse, type NextRequest } from "next/server";

/**
 * The 404, in the right language and without JavaScript.
 *
 * With one root layout per language Next.js has no stable way to render a
 * designed page for an unknown address, so anything not listed here is answered
 * with the 404 page of its language and status 404.
 *
 * ADDING A PAGE: add its address to PAGES, or it will answer 404.
 * The full steps are in docs/adding-a-page.md.
 */
const PAGES = new Set([
  "/",
  "/en",
  "/privacy",
  "/en/privacy",
  "/work/hise-zilavec",
  "/en/work/hise-zilavec",
  "/vivelle-beauty",
]);

// Static files are left to the server.
const FILE = /\.(avif|css|gif|ico|jpe?g|js|json|map|mp4|png|svg|txt|webm|webmanifest|webp|woff2?|xml)$/i;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (PAGES.has(pathname) || FILE.test(pathname) || pathname === "/vivelle-beauty/vivelle-beauty.html") {
    return NextResponse.next();
  }

  const english = pathname === "/en" || pathname.startsWith("/en/");
  const url = request.nextUrl.clone();
  url.pathname = english ? "/en/page-not-found" : "/stran-ni-najdena";
  return NextResponse.rewrite(url, { status: 404 });
}

export const config = { matcher: ["/((?!_next/|api/).*)"] };
