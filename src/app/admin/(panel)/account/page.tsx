import { requireUser } from "@/lib/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { ChangePasswordForm } from "@/components/admin/ChangePasswordForm";

export default async function Account() {
  const u = await requireUser();
  return (
    <>
      <PageHeader title="Your account" description={`${u.name} · ${u.email} · ${u.role.toLowerCase()}`} />
      <ChangePasswordForm />
    </>
  );
}
