const { NextResponse } = require("next/server");
const { VerifyToken } = require("@/utility/JWTTokenHelper");

async function middleware(req) {
  const pathname = req.nextUrl.pathname;

  if (pathname.startsWith("/dashboard") || pathname.startsWith("/api/dashboard")) {
    try {
      // const token = req.cookies.get("token")?.value;
      // if (!token) throw new Error("No token");

      // const payload = await VerifyToken(token);

      // const requestHeader = new Headers(req.headers);
      // requestHeader.set("email", payload.email);
      // requestHeader.set("id", payload.id);

      // return NextResponse.next({ request: { headers: requestHeader } });
     
    } catch (e) {
      // if (pathname.startsWith("/dashboard")) {
      //   return NextResponse.redirect(new URL("/login", req.url));
      // } else {
      //   return NextResponse.json({ status: false, error: "Unauthorized" });
      // }
    }
  }

  return NextResponse.next();
}

const config = {
  matcher: ["/dashboard/:path*", "/api/dashboard/:path*"],
};

module.exports = { middleware, config };
