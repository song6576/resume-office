"use client";

import { useI18n } from "@/i18n/locale-context";
import { TopNav } from "./TopNav";

export function PublicShell({ children }: { children: React.ReactNode }) {
  const dict = useI18n();

  return (
    <div className="min-h-screen text-text-main">
      <TopNav />
      <main className="mx-auto w-full max-w-7xl px-6 py-10">{children}</main>
      <footer className="mt-16 border-t border-white/50 bg-white/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-8 text-sm text-text-muted">
          <span>© 2026 Mio.Dev</span>
          <span>{dict.footer}</span>
        </div>
      </footer>
    </div>
  );
}
