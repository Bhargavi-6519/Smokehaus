import { IMAGES } from '@/images';

export function TileRow() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-8">
      <div className="grid gap-5 sm:grid-cols-5">
        {/* Left tile — 40% */}
        <div className="relative overflow-hidden rounded-5xl bg-charcoal p-7 sm:col-span-2 sm:p-10">
          <h3 className="display-type max-w-[12ch] text-4xl leading-[0.95] text-cream sm:text-5xl">
            Free Fries Every Order!
          </h3>
          <img
            src={IMAGES.friesSmall}
            alt="Golden french fries in a paper container"
            className="absolute -bottom-6 -right-6 h-32 w-32 rotate-12 rounded-3xl object-cover opacity-90 sm:h-44 sm:w-44"
            loading="lazy"
          />
        </div>

        {/* Right tile — 60% */}
        <div className="relative overflow-hidden rounded-5xl bg-charcoal p-7 sm:col-span-3 sm:p-10">
          <h3 className="display-type max-w-[14ch] text-4xl leading-[0.95] text-cream sm:text-5xl lg:text-6xl">
            Discover the Best Burgers in Town!
          </h3>
          <img
            src={IMAGES.tileBurger}
            alt="A stacked Smokehaus burger with all the toppings"
            className="absolute -bottom-8 -right-8 h-40 w-48 rounded-3xl object-cover sm:h-56 sm:w-64"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
