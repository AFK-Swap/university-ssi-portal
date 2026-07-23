import { NextResponse } from "next/server";

export function middleware(request) {
  const session = request.cookies.get("ssi_session");
  const protectedPaths = ["/dashboard", "/profile"];

  if (protectedPaths.includes(request.nextUrl.pathname) && !session) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard", "/profile"],
};