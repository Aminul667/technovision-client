import { isAdminRole } from "@/constants/role";
import { userService } from "@/services/user.service";
import { NextRequest, NextResponse } from "next/server";
// import { userService } from "./services/user.service";
// import { Roles } from "./constants/role";

const AUTH_ROUTES = ["/login", "/signup"];

// Only allow same-site paths ("/foo"), never protocol-relative ("//evil.com")
// or absolute URLs, so the redirect param can't be abused as an open redirect.
const isSafeRedirect = (value: string | null): value is string =>
  !!value && value.startsWith("/") && !value.startsWith("//");

export const proxy = async (request: NextRequest) => {
  const { pathname } = request.nextUrl;

  const { data } = await userService.getSession();

  const isAuthenticated = Boolean(data);
  const isAdmin = isAdminRole(data?.user?.role);

  //  NOT authenticated
  //  - allow /login & /signup
  //  - block protected routes, remembering where the user was headed
  if (!isAuthenticated) {
    if (AUTH_ROUTES.some((route) => pathname.startsWith(route))) {
      return NextResponse.next(); // ✅ allow login/signup
    }

    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname + request.nextUrl.search);
    return NextResponse.redirect(loginUrl);
  }

  //  Authenticated users
  //  - block /login & /signup, honoring a pending redirect target
  if (AUTH_ROUTES.some((route) => pathname.startsWith(route))) {
    const redirect = request.nextUrl.searchParams.get("redirect");
    const target = isSafeRedirect(redirect) ? redirect : "/";
    return NextResponse.redirect(new URL(target, request.url));
  }

  // Role-based access control
  if (isAdmin && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/admin-dashboard", request.url));
  }

  if (!isAdmin && pathname.startsWith("/admin-dashboard")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
};

export const config = {
  matcher: [
    "/login",
    "/signup",
    // /cart is open to guests (guest cart); login is required from checkout
    // on, and the redirect param brings them back to /checkout afterwards.
    "/checkout",
    "/checkout/:path*",
    "/dashboard",
    "/dashboard/:path*",
    "/admin-dashboard",
    "/admin-dashboard/:path*",
  ],
};
