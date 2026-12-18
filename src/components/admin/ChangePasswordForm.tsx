"use client";

import { useActionState } from "react";
import { KeyRound, Loader2 } from "lucide-react";
import { changeOwnPassword } from "@/app/admin/actions";

export function ChangePasswordForm() {
  const [state, action, pending] = useActionState(changeOwnPassword, null);
  return (
    <form action={action} className="max-w-md rounded-2xl border border-stone bg-white/70 p-6">
      <h2 className="font-display font-semibold">Change password</h2>
      <div className="mt-4 grid gap-3">
        <label className="grid gap-1 text-sm font-semibold">Current password<input name="current" type="password" className="adm-input" required autoComplete="current-password" /></label>
        <label className="grid gap-1 text-sm font-semibold">New password<input name="next" type="password" className="adm-input" required minLength={12} autoComplete="new-password" /></label>
        <label className="grid gap-1 text-sm font-semibold">Confirm new password<input name="confirm" type="password" className="adm-input" required minLength={12} autoComplete="new-password" /></label>
      </div>
      {state && !state.ok && <p className="mt-3 text-sm text-red-700">{state.error}</p>}
      <button className="adm-btn mt-4" disabled={pending}>{pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}Update password</button>
      <p className="mt-3 text-xs text-mute">You will be signed out of all sessions and asked to sign in again.</p>
    </form>
  );
}
