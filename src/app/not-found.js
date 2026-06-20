import Link from 'next/link';
import Button from '@/components/ui/Button';
import GalaxyBackground from '@/components/common/GalaxyBackground';

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center galaxy-bg px-5">
      <GalaxyBackground />
      <div className="relative z-10 text-center">
        <h1 className="font-display text-8xl gradient-text mb-4">404</h1>
        <p className="text-cream/60 mb-8">
          This page seems to have wandered off the path of wellness.
        </p>
        <Button as={Link} href="/" size="lg">
          Return Home
        </Button>
      </div>
    </div>
  );
}
