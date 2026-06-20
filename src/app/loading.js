export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center galaxy-bg">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-gold-500/20 border-t-gold-500 animate-spin" />
        <p className="text-cream/40 text-sm tracking-wide">Loading...</p>
      </div>
    </div>
  );
}
