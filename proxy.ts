import { type NextRequest, NextResponse } from "next/server";

const LOGIN_PATH = "/secret-login";
const DASHBOARD_PATHS = [
  "/administrator",
  "/articles",
  "/categories",
  "/media",
  "/settings",
  "/users",
];

function matchesPath(pathname: string, route: string) {
  return pathname === route || pathname.startsWith(`${route}/`);
}

function isDashboardPath(pathname: string) {
  return DASHBOARD_PATHS.some((route) => matchesPath(pathname, route));
}

function redirectToLogin(request: NextRequest) {
  const loginUrl = new URL(LOGIN_PATH, request.url);
  // The callback is a same-origin path generated from this request, never a
  // client-supplied redirect target.
  loginUrl.searchParams.set(
    "callbackUrl",
    `${request.nextUrl.pathname}${request.nextUrl.search}`,
  );
  return NextResponse.redirect(loginUrl);
}

/**
 * Lightweight navigation guard only. Cookie presence is not proof of
 * authentication; the existing /auth/me guard and backend authorization remain
 * authoritative. Configure the cookie name to match the backend's session
 * cookie. No role claims are read from client-controlled cookies.
 */
export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  const cookieName = process.env.AUTH_SESSION_COOKIE_NAME;
  const hasSessionCookie = Boolean(
    cookieName && request.cookies.get(cookieName)?.value,
  );

  if (isDashboardPath(pathname) && !hasSessionCookie) {
    return redirectToLogin(request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Limit execution to application pages. API calls, Next internals,
     * optimized images, and common static metadata are intentionally excluded.
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)",
  ],
};
