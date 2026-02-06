import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isTokenExpired } from "./lib/check-token-expiry";

const PUBLIC_ROUTES = [
  "/login",
  "/otp-verification",
  "/forgot-password",
  "/set-password",
];
// This function can be marked `async` if using `await` inside
export default function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const token = request.cookies.get("accessToken")?.value;

  const isExpired = isTokenExpired(token);

  if (isExpired || !token) {
    if (PUBLIC_ROUTES.includes(path)) {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (PUBLIC_ROUTES.includes(path)) {
    return NextResponse.redirect(new URL("/properties", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|static|favicon.ico|assets|favicon|manifest.json|_next).*)",
  ],
};
