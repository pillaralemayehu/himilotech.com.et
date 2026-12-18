import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { Emblem } from "@/components/site/Emblem";
import { LoginForm } from "./LoginForm";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ changed?: string }> }) {
  if (await getCurrentUser()) redirect("/admin");
  const { changed } = await searchParams;
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <Emblem className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 opacity-90" ink="#F7F4EC" knock="#0E0F0C" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-ivory/60">
          <p className="font-display text-sm">HimiloX Technologies PLC</p>
          <p className="text-sm">Content management system</p>
        </div>
      </div>
      <div className="grid place-items-center p-6">
        <div className="w-full max-w-sm">
          <Emblem className="h-14 w-14 lg:hidden" ink="#0E0F0C" knock="#F7F4EC" />
          <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight">Sign in</h1>
          <p className="mt-2 text-sm text-mute">Authorised staff only. Activity is logged.</p>
          {changed && <p className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">Password changed. Please sign in again.</p>}
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
