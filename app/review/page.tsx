import { redirect } from "next/navigation";
import { Brand } from "@/components/brand";
import { hasPreviewAccess } from "@/lib/access";
import { safeReturnPath } from "@/lib/preview-token";
import { ReviewForm } from "./review-form";

export const metadata = { title: "Client preview" };

export default async function ReviewPage({ searchParams }: PageProps<"/review">) {
  const { returnTo } = await searchParams;
  const target = safeReturnPath(typeof returnTo === "string" ? returnTo : "/");
  if (await hasPreviewAccess()) redirect(target);
  return <main className="review-screen"><section className="panel review-panel">
    <Brand /><h1>Client preview</h1><p>Enter the review passphrase to explore the rental experience.</p>
    <ReviewForm returnTo={target} />
  </section></main>;
}
