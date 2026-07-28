import { IMAGES } from '@/images';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-6 sm:pt-10">
      {/* Background stacked headline — reads as a graphic element */}
      <div className="pointer-events-none select-none text-center">
        <h1 className="display-type hero-headline text-charcoal/15">
          Smoky
        </h1>
        <h1 className="display-type hero-headline text-charcoal/15">
          Crispy
        </h1>
        <h1 className="display-type hero-headline text-charcoal/15">
          Burger
        </h1>
      </div>

      {/* Hero burger image overlapping the headline, floating animation */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="animate-float-y relative w-[78vw] max-w-[620px] sm:w-[60vw]">
          <img
            src={IMAGES.heroBurger}
            alt="Signature Smokehaus double patty cheeseburger with bacon, tomato, onion, lettuce and dripping sauce"
            className="w-full rounded-[2.5rem] object-cover shadow-2xl"
            loading="eager"
          />

          {/* Rotating seal badge */}
          <div className="absolute -right-4 -top-6 sm:-right-8 sm:-top-10">
            <div className="animate-spin-slow flex h-20 w-20 items-center justify-center rounded-full bg-tomato text-cream shadow-lg sm:h-28 sm:w-28">
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <defs>
                  <path
                    id="circlePath"
                    d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text className="fill-cream font-body text-[10px] font-bold uppercase tracking-widest sm:text-xs">
                  <textPath href="#circlePath" startOffset="0">
                    Grilled Fresh Daily • Grilled Fresh Daily •
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer to give the absolute image room */}
      <div className="h-[55vh] sm:h-[70vh]" />
    </section>
  );
}
