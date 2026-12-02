
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  FlaskConical,
  BookOpen,
  NotebookPen,
  Settings,
  ExternalLink,
} from "lucide-react";

const navigation = [
  {
    label: "GENEL",
    items: [
      {
        label: "Genel Bakış",
        href: "/admin",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "İÇERİK YÖNETİMİ",
    items: [
      {
        label: "Tüm İçerikler",
        href: "/admin/content",
        icon: FileText,
      },
      {
        label: "Araştırmalar",
        href: "/admin/research",
        icon: FlaskConical,
      },
      {
        label: "Ödevler",
        href: "/admin/assignments",
        icon: BookOpen,
      },
      {
        label: "Blog",
        href: "/admin/blog",
        icon: NotebookPen,
      },
    ],
  },
  {
    label: "SİSTEM",
    items: [
      {
        label: "Ayarlar",
        href: "/admin/settings",
        icon: Settings,
      },
    ],
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] flex-col border-r border-white/[0.07] bg-[#17251f] text-white lg:flex">
      <div className="flex h-[76px] items-center border-b border-white/[0.07] px-7">
        <Link href="/admin" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#a7e4c1] text-sm font-bold text-[#17251f]">
            GA
          </div>
          <div>
            <p className="text-sm font-semibold tracking-wide">Workspace</p>
            <p className="mt-0.5 text-[10px] tracking-[0.16em] text-white/40">
              ADMINISTRATION
            </p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 space-y-8 overflow-y-auto px-4 py-8">
        {navigation.map((section) => (
          <div key={section.label}>
            <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.18em] text-white/35">
              {section.label}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href ||
                  (item.href !== "/admin" &&
                    pathname.startsWith(`${item.href}/`));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] transition ${
                      active
                        ? "bg-[#a7e4c1]/15 font-medium text-[#a7e4c1]"
                        : "text-white/60 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    <Icon className="h-[17px] w-[17px]" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/[0.07] p-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-xl px-3 py-3 text-xs text-white/50 transition hover:bg-white/[0.05] hover:text-white"
        >
          <ExternalLink className="h-4 w-4" />
          Siteyi görüntüle
        </Link>
      </div>
    </aside>
  );
}
