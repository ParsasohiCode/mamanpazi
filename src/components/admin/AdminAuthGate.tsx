"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAdminAuthStore } from "@/stores/adminAuthStore";

export function AdminAuthGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAdminAuthStore((s) => s.user);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const unsub = useAdminAuthStore.persist.onFinishHydration(() => {
      setReady(true);
    });
    setReady(useAdminAuthStore.persist.hasHydrated());
    return unsub;
  }, []);

  const isLogin = pathname === "/admin/login";

  useEffect(() => {
    if (!ready) return;
    if (!user && !isLogin) {
      router.replace("/admin/login");
    } else if (user && isLogin) {
      router.replace("/admin");
    }
  }, [ready, user, isLogin, router]);

  if (!ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-bg-cream">
        <div className="h-10 w-10 rounded-full border-2 border-saffron/30 border-t-saffron animate-spin" />
      </div>
    );
  }

  if (!user && !isLogin) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-bg-cream">
        <div className="h-10 w-10 rounded-full border-2 border-saffron/30 border-t-saffron animate-spin" />
      </div>
    );
  }

  if (user && isLogin) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-bg-cream">
        <div className="h-10 w-10 rounded-full border-2 border-saffron/30 border-t-saffron animate-spin" />
      </div>
    );
  }

  return <>{children}</>;
}
