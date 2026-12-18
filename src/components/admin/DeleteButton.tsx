"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import type { ActionResult } from "@/app/admin/actions";

export function DeleteButton({ action, label, redirectTo, text }: { action: () => Promise<ActionResult>; label: string; redirectTo?: string; text?: string }) {
  const [pending, start] = useTransition();
  const router = useRouter();
  return (
    <button
      type="button"
      className="adm-btn-light px-2.5 text-red-700 hover:border-red-700"
      aria-label={text ?? "Delete"}
      disabled={pending}
      onClick={() => {
        if (!confirm(label)) return;
        start(async () => {
          const r = await action();
          if (!r.ok) return alert(r.error);
          if (redirectTo) router.push(redirectTo);
          else router.refresh();
        });
      }}
    >
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
      {text}
    </button>
  );
}
