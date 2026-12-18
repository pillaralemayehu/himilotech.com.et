import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/admin/PageHeader";
import { CreateUserForm, UserRowActions } from "@/components/admin/UserAdmin";

export default async function UsersPage() {
  const me = await requireAdmin();
  const users = await prisma.user.findMany({ orderBy: { createdAt: "asc" } });
  return (
    <>
      <PageHeader title="Users" description="People who can sign in to the CMS. Editors manage content and inquiries; administrators can also manage users and see the activity log." />
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="overflow-x-auto rounded-2xl border border-stone bg-white/70">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-stone bg-sand/60 text-xs uppercase tracking-wide text-mute">
              <tr><th className="px-4 py-3">User</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Last sign-in</th><th className="px-4 py-3 text-right">Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-stone">
              {users.map((u) => (
                <tr key={u.id} className={u.active ? "" : "opacity-50"}>
                  <td className="px-4 py-3"><span className="font-semibold">{u.name}</span>{u.id === me.id && <span className="ml-2 text-xs text-gold-deep">(you)</span>}<span className="block text-xs text-mute">{u.email}</span></td>
                  <td className="px-4 py-3 capitalize">{u.role.toLowerCase()}{!u.active && " · disabled"}</td>
                  <td className="px-4 py-3 text-mute">{u.lastLoginAt ? formatDate(u.lastLoginAt, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "Never"}</td>
                  <td className="px-4 py-3">{u.id !== me.id && <UserRowActions id={u.id} active={u.active} role={u.role} />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <CreateUserForm />
      </div>
    </>
  );
}
