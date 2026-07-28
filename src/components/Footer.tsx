import { Instagram, Facebook, Youtube, Menu } from 'lucide-react';

export function Footer() {
  return (
    <footer id="order" className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-8">
      <div className="flex flex-col items-center justify-between gap-6 border-t border-charcoal/15 pt-6 sm:flex-row">
        <div className="flex items-center gap-5">
          <a href="#" aria-label="Instagram" className="text-charcoal transition hover:text-tomato">
            <Instagram className="h-6 w-6" />
          </a>
          <a href="#" aria-label="Facebook" className="text-charcoal transition hover:text-tomato">
            <Facebook className="h-6 w-6" />
          </a>
          <a href="#" aria-label="YouTube" className="text-charcoal transition hover:text-tomato">
            <Youtube className="h-6 w-6" />
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1.5 font-body text-sm font-bold text-charcoal transition hover:text-tomato">
            <Menu className="h-5 w-5" />
            Menu
          </button>
          <a
            href="#top"
            className="rounded-full bg-charcoal px-6 py-2.5 font-body text-sm font-bold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-tomato"
          >
            Order Now
          </a>
        </div>
      </div>
      <p className="mt-6 text-center font-body text-xs font-semibold text-charcoal/50 sm:text-left">
        © {new Date().getFullYear()} Smokehaus. All rights reserved.
      </p>
    </footer>
  );
}
