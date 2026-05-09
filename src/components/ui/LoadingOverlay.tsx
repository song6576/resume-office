export function LoadingOverlay({ text }: { text: string }) {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-white/70 backdrop-blur-sm">
      <div className="flex items-center gap-3 rounded-full bg-white px-5 py-3 shadow-soft">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <span className="text-sm font-medium text-primary">{text}</span>
      </div>
    </div>
  );
}
