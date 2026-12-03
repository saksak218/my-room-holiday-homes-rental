import { NextResponse, type NextRequest } from "next/server";
import { previewCookie, verifyPreview } from "@/lib/preview-token";

export async function proxy(request: NextRequest) {
  if (await verifyPreview(request.cookies.get(previewCookie)?.value)) {
    const response = NextResponse.next();
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new NextResponse("Review access required.", { status: 401 });
  }
  const target = new URL("/review", request.url);
  target.searchParams.set("returnTo", request.nextUrl.pathname + request.nextUrl.search);
  const response = NextResponse.redirect(target);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/((?!review(?:/|$)|_next/static|_next/image|images/|favicon.ico|icon.svg|robots.txt).*)"],
};
