import type { Metadata } from "next";
import "./globals.css";
import { LocaleProvider } from "@/i18n/locale-context";
import { PublicShell } from "@/components/layout/PublicShell";

export const metadata: Metadata = {
  title: "Mio.Dev Portfolio",
  description: "Personal resume and AI job matching",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LocaleProvider>
          <PublicShell>{children}</PublicShell>
        </LocaleProvider>
      </body>
    </html>
  );
}
