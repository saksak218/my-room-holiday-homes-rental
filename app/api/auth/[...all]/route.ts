import { toNextJsHandler } from "better-auth/next-js";
import { hasPreviewAccess } from "@/lib/access";
import { staffAuth } from "@/lib/auth";
import { allowRequest } from "@/lib/rate-limit";

export async function POST(request: Request) {
  if (!(await hasPreviewAccess())) return Response.json({ message: "Review access required." }, { status: 401 });
  const route = new URL(request.url).pathname.replace(/\/$/, "");
  if (!["/api/auth/sign-in/email", "/api/auth/sign-out"].includes(route)) {
    return Response.json({ message: "This authentication operation is unavailable." }, { status: 404 });
  }
  if (route.endsWith("/sign-in/email") && !(await allowRequest("staff-signin", request.headers, 18))) {
    return Response.json({ message: "Too many sign-in attempts. Please try again later." }, { status: 429 });
  }
  return toNextJsHandler(staffAuth()).POST(request);
}
