import { hasPreviewAccess } from "@/lib/access";
import { homesById } from "@/lib/catalogue";

export async function GET(request: Request) {
  if (!(await hasPreviewAccess())) return Response.json({ error: "Review access required." }, { status: 401 });
  const ids = new URL(request.url).searchParams.get("ids") ?? "";
  const result = await homesById(ids, 60);
  return Response.json(result, { headers: { "Cache-Control": "private, no-store" } });
}
