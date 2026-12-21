import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const email = request.cookies.get("email");
  const password = request.cookies.get("password");

  if (!email && !password) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}
