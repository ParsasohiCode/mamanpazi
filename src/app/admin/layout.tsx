import { AdminAuthGate } from "@/components/admin/AdminAuthGate";
import { AdminShellAware } from "@/components/admin/AdminShellAware";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminAuthGate>
      <AdminShellAware>{children}</AdminShellAware>
    </AdminAuthGate>
  );
}
