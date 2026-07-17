"use client";

import { usePathname } from "next/navigation";
import { AdminShell } from "./AdminShell";

export function AdminShellAware({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }
  return <AdminShell>{children}</AdminShell>;
}
