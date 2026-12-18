"use client";

import { useActionState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Loader2, UserPlus } from "lucide-react";
import { createUser, deleteUser, resetUserPassword, setUserState } from "@/app/admin/actions";
import { DeleteButton } from "./DeleteButton";

export function CreateUserForm() {
  const [state, action, pending] = useActionState(createUser, null);
  return (
    <form action={action} className="h-fit rounded-2xl border border-stone bg-white/70 p-6">
      <h2 className="font-display font-semibold">Add a user</h2>
      <div className="mt-4 grid gap-3">
        <label className="grid gap-1 text-sm font-semibold">Full name<input name="name" className="adm-input" required /></label>
        <label className="grid gap-1 text-sm font-semibold">Email<input name="email" type="email" className="adm-input" required /></label>
        <label className="grid gap-1 text-sm font-semibold">Role
          <select name="role" className="adm-input"><option value="EDITOR">Editor</option><option value="ADMIN">Administrator</option></select>
        </label>
        <label className="grid gap-1 text-sm font-semibold">Temporary password<input name="password" type="text" className="adm-input font-mono" minLength={12} required autoComplete="new-password" /></label>
        <p className="text-xs text-mute">12+ characters with upper-case, lower-case and a number. Ask the person to change it after signing in.</p>
      </div>
      {state && <p className={`mt-3 text-sm ${state.ok ? "text-emerald-700" : "text-red-700"}`}>{state.ok ? state.message : state.error}</p>}
      <button className="adm-btn mt-4" disabled={pending}>{pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}Create user</button>
    </form>
  );
}

export function UserRowActions({ id, active, role }: { id: string; active: boolean; role: string }) {
  const [pending, start] = useTransition();
  const router = useRouter();
  const run = (fn: () => Promise<{ ok: boolean; error?: string; message?: string }>) =>
    start(async () => {
      const r = await fn();
      if (!r.ok) alert(r.error);
      else if (r.message) alert(r.message);
      router.refresh();
    });
  return (
    <div className="flex flex-wrap justify-end gap-2">
      {pending && <Loader2 className="h-4 w-4 animate-spin self-center" />}
      <button className="adm-btn-light px-2.5 py-1.5 text-xs" onClick={() => run(() => setUserState(id, { role: role === "ADMIN" ? "EDITOR" : "ADMIN" }))}>Make {role === "ADMIN" ? "editor" : "admin"}</button>
      <button className="adm-btn-light px-2.5 py-1.5 text-xs" onClick={() => run(() => setUserState(id, { active: !active }))}>{active ? "Disable" : "Enable"}</button>
      <button className="adm-btn-light px-2.5 py-1.5 text-xs" aria-label="Reset password" onClick={() => { const p = prompt("New temporary password (12+ chars, upper, lower, number):"); if (p) run(() => resetUserPassword(id, p)); }}><KeyRound className="h-3.5 w-3.5" /></button>
      <DeleteButton action={deleteUser.bind(null, id)} label="Delete this user? They will lose access immediately." />
    </div>
  );
}
