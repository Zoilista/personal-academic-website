
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";

export default function AdminHeader({
  username,
}: {
  username: string;
}) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      router.replace("/admin/login");
      router.refresh();
    } catch {
      setLoading(false);
    }
  }

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-black/[0.06] bg-[#f5f5f2]/90 px-5 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#111713]/90 sm:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 hover:bg-black/5 dark:hover:bg-white/5 lg:hidden"
          aria-label="Menüyü aç veya kapat"
        >
          {menuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6aaf86]">
            Administration
          </p>
          <p className="mt-1 text-sm font-semibold">Workspace</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-xs font-medium">{username}</p>
          <p className="mt-1 text-[10px] text-neutral-500">Administrator</p>
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#a7e4c1]/20 text-xs font-semibold text-[#6aaf86]">
          {username.slice(0, 2).toUpperCase()}
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loading}
          className="flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] px-3 text-xs transition hover:bg-black/5 disabled:opacity-50 dark:border-white/[0.1] dark:hover:bg-white/5"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">
            {loading ? "Çıkış..." : "Çıkış"}
          </span>
        </button>

        <Link
          href="/"
          target="_blank"
          aria-label="Siteyi görüntüle"
          className="hidden rounded-lg p-2 transition hover:bg-black/5 dark:hover:bg-white/5 sm:block"
        >
          <ExternalLink className="h-4 w-4" />
        </Link>
      </div>

      {menuOpen && (
        <div className="absolute left-0 right-0 top-full border-b border-black/10 bg-[#f5f5f2] p-4 dark:border-white/10 dark:bg-[#17251f] lg:hidden">
          <nav className="space-y-1">
            {[
              ["Genel Bakış", "/admin"],
              ["Tüm İçerikler", "/admin/content"],
              ["Araştırmalar", "/admin/research"],
              ["Ödevler", "/admin/assignments"],
              ["Blog", "/admin/blog"],
              ["Ayarlar", "/admin/settings"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm hover:bg-black/5 dark:hover:bg-white/5"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
