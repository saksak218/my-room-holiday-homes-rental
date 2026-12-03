import { redirect } from "next/navigation";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { SignInForm } from "@/components/staff-auth-forms";
import { getStaff } from "@/lib/access";

export default async function SignInPage() {
  if (await getStaff()) redirect("/admin");
  return <main className="staff-sign-in-screen"><section className="panel staff-sign-in-panel"><Brand />
    <h1>Staff sign-in</h1><p>Use your assigned demo staff credentials.</p><SignInForm /><Link href="/" className="mt-3 inline-block underline">Return to the preview</Link>
  </section></main>;
}
