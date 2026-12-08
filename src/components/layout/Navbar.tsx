import { Button } from '@/components/ui/button';

interface NavbarProps {
  onContactClick: () => void;
}

export const Navbar = ({ onContactClick }: NavbarProps) => (
  <header className="sticky top-0 z-50 bg-white border-b border-slate-200/50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-auto py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img src="/texbest-logo.png" alt="Texbest Pest Control" className="h-12 md:h-[72px] w-auto" />
      </div>

      <Button
        onClick={onContactClick}
        className="bg-red-700 hover:bg-red-800 text-white font-bold"
      >
        Free Quote
      </Button>
    </div>
  </header>
);
