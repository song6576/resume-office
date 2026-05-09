"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n, useLocale } from "@/i18n/locale-context";
import { navItems } from "@/i18n/messages";

export function TopNav() {
  const pathname = usePathname();
  const dict = useI18n();
  const { locale, toggleLocale } = useLocale();

  return (
    <nav className="sticky top-0 z-50 border-b border-white/40 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-primary">
          {dict.brand}
        </Link>
        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href || (pathname === "/" && item.href === "/about");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-2 text-sm transition ${
                  active ? "border-b-2 border-primary text-primary font-bold" : "text-text-muted hover:text-primary"
                }`}
              >
                {dict.nav[item.key]}
              </Link>
            );
          })}
        </div>
        <button
          onClick={toggleLocale}
          className="rounded-full border border-white/60 bg-white/70 px-4 py-2 text-xs font-semibold text-primary"
        >
          {locale === "zh" ? "中文 / EN" : "EN / 中文"}
        </button>
      </div>
    </nav>
  );
}
