export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
        <span className="text-[11px] uppercase tracking-[0.24em] text-muted">
          Aashray Prime Properties
        </span>
      </div>
    </div>
  );
}
