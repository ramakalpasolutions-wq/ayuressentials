import { cn } from '@/utils/cn';

const variants = {
  gold: 'bg-gold-500/15 text-gold-300 border-gold-500/30',
  green: 'bg-forest-600/15 text-forest-300 border-forest-500/30',
  dark: 'bg-black/40 text-cream/80 border-white/10',
  rose: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
};

export default function Badge({ children, variant = 'gold', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium tracking-wide backdrop-blur-sm',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
