import { homesById } from "@/lib/catalogue";

export async function GET(request: Request) {
  const ids = new URL(request.url).searchParams.get("ids") ?? "";
  const result = await homesById(ids, 60);
  return Response.json(result, { headers: { "Cache-Control": "private, no-store" } });
}
