
"use client";

import { Suspense, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

import { useLanguage } from "@/components/providers/language-provider";
import { translations } from "@/data/translations";

const navigation = [
  { key: "research", href: "/research" },
  { key: "blog", href: "/blog" },
  { key: "assignments", href: "/assignments" },
  { key: "about", href: "/about" },
] as const;

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

type TransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => {
    finished: Promise<void>;
  };
};

function NavbarContent() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();

  const t = translations[language];

  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function toggleTheme() {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    const transitionDocument = document as TransitionDocument;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !transitionDocument.startViewTransition
    ) {
      setTheme(nextTheme);
      return;
    }

    transitionDocument.startViewTransition(() => {
      setTheme(nextTheme);
    });
  }

  function renderLanguageSwitcher() {
    return (
      <div
        className="flex items-center rounded-full border border-border p-1"
        aria-label="Language selection"
      >
        <button
          type="button"
          onClick={() => setLanguage("tr")}
          aria-pressed={language === "tr"}
          className={`rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
            language === "tr"
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          TR
        </button>

        <button
          type="button"
          onClick={() => setLanguage("en")}
          aria-pressed={language === "en"}
          className={`rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
            language === "en"
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          EN
        </button>
      </div>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-16">
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="text-lg font-bold tracking-tight"
        >
          GÖRKEM ALTUN<span className="text-accent">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => {
            const active =
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm transition-colors ${
                  active
                    ? "font-semibold text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {t.navigation[item.key]}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {renderLanguageSwitcher()}

          <button
            type="button"
            aria-label="Change color theme"
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors duration-300 hover:bg-surface-secondary hover:text-foreground"
          >
            {mounted &&
              (resolvedTheme === "dark" ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              ))}
          </button>

          <Link
            href="/research"
            className="hidden items-center gap-2 rounded-full bg-[#26352d] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:scale-[1.03] hover:bg-[#34483c] dark:bg-[#a7e4c1] dark:text-[#20352a] dark:hover:bg-[#bcebd0] sm:flex"
          >
            {t.common.exploreWork}
            <ArrowUpRight size={14} />
          </Link>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="border-t border-border bg-background px-6 py-5 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col">
            {navigation.map((item) => {
              const active =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`border-b border-border py-4 text-sm ${
                    active
                      ? "font-semibold text-foreground"
                      : "text-muted"
                  }`}
                >
                  {t.navigation[item.key]}
                </Link>
              );
            })}

            <Link
              href="/research"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 inline-flex items-center gap-2 py-3 text-sm font-semibold"
            >
              {t.common.exploreWork}
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-16">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight"
            >
              GÖRKEM ALTUN<span className="text-accent">.</span>
            </Link>
          </div>
        </header>
      }
    >
      <NavbarContent />
    </Suspense>
  );
}
