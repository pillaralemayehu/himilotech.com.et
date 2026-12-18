"use client";

import { useActionState } from "react";
import { Loader2, LogIn } from "lucide-react";
import { loginAction } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, {});
  return (
    <form action={action} className="mt-8 grid gap-4">
      <label className="grid gap-1.5 text-sm font-semibold">Email<input key={state?.email} defaultValue={state?.email} className="adm-input" name="email" type="email" autoComplete="username" required /></label>
      <label className="grid gap-1.5 text-sm font-semibold">Password<input className="adm-input" name="password" type="password" autoComplete="current-password" required /></label>
      {state?.error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">{state.error}</p>}
      <button className="adm-btn mt-2 justify-center py-3" disabled={pending}>
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />} Sign in
      </button>
    </form>
  );
}
