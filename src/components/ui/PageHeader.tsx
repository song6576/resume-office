"use client";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  align?: "left" | "center";
}

export function PageHeader({ title, subtitle, align = "left" }: PageHeaderProps) {
  return (
    <header className={`mb-12 ${align === "center" ? "text-center" : "text-left"}`}>
      <h1 className="mb-4 text-4xl font-bold tracking-tight text-primary md:text-5xl">{title}</h1>
      <p className={`text-base leading-7 text-text-muted ${align === "center" ? "mx-auto max-w-3xl" : "max-w-2xl"}`}>{subtitle}</p>
    </header>
  );
}
