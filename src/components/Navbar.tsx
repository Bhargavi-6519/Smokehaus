import { useState } from 'react';
import { Menu, Flame } from 'lucide-react';

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/80 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-charcoal text-gold">
            <Flame className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <span className="display-type text-2xl text-charcoal sm:text-3xl">
            Smokehaus
          </span>
        </a>

        <div className="flex items-center gap-3 sm:gap-6">
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-1.5 font-body text-sm font-bold text-charcoal transition hover:text-tomato sm:text-base"
          >
            <Menu className="h-5 w-5" />
            Menu
          </button>
          <a
            href="#order"
            className="rounded-full bg-charcoal px-5 py-2.5 font-body text-sm font-bold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-tomato sm:px-7 sm:text-base"
          >
            Order Now
          </a>
        </div>
      </nav>
      {open && (
        <div className="border-t border-charcoal/10 bg-cream px-5 pb-4 sm:px-8">
          <ul className="space-y-2 font-body text-sm font-semibold text-charcoal">
            <li><a href="#promo" className="block py-1.5 hover:text-tomato">Flavor That Makes History</a></li>
            <li><a href="#assembly" className="block py-1.5 hover:text-tomato">Build the Burger</a></li>
            <li><a href="#review" className="block py-1.5 hover:text-tomato">Reviews</a></li>
            <li><a href="#order" className="block py-1.5 hover:text-tomato">Order Now</a></li>
          </ul>
        </div>
      )}
    </header>
  );
}
