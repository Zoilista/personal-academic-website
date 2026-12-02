
import type { ReactNode } from "react";
import { Suspense } from "react";

import { requireAdmin } from "@/lib/admin";
import AdminSidebar from "@/components/admin/admin-sidebar";
import AdminHeader from "@/components/admin/admin-header";

async function AdminPanelShell({
  children,
}: {
  children: ReactNode;
}) {
  const session = await requireAdmin();

  return (
    <div className="min-h-screen bg-[#f5f5f2] text-[#1d3930] dark:bg-[#111713] dark:text-[#f5f5f2]">
      <AdminSidebar />

      <div className="min-h-screen lg:pl-[260px]">
        <AdminHeader username={session.username} />

        <div className="px-5 py-8 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function AdminPanelLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f5f5f2] text-sm text-neutral-500 dark:bg-[#111713]">
          Yönetim paneli yükleniyor...
        </div>
      }
    >
      <AdminPanelShell>{children}</AdminPanelShell>
    </Suspense>
  );
}
