import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className = "" }: GlassCardProps) {
  return <article className={`glass-card rounded-3xl p-6 md:p-8 ${className}`}>{children}</article>;
}
