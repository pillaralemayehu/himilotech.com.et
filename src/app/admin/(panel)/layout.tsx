import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Sidebar } from "@/components/admin/Sidebar";
import { logoutAction } from "../actions";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const newCount = await prisma.inquiry.count({ where: { status: "NEW" } });
  return (
    <>
      <Sidebar user={user} newCount={newCount} logout={logoutAction} />
      <div className="lg:pl-64">
        <main className="mx-auto max-w-6xl px-5 py-8 md:px-10 md:py-10">{children}</main>
      </div>
    </>
  );
}
