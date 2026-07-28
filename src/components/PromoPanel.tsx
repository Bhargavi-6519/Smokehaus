import { IMAGES } from '@/images';

export function PromoPanel() {
  return (
    <section id="promo" className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-16">
      <div className="grid items-center gap-8 rounded-5xl bg-gold p-6 sm:grid-cols-2 sm:p-10 lg:p-14">
        <div className="order-2 sm:order-1">
          <img
            src={IMAGES.promoBurger}
            alt="Close-up of a juicy Smokehaus burger with melted cheese and fresh toppings"
            className="aspect-square w-full rounded-4xl object-cover shadow-xl"
            loading="lazy"
          />
        </div>
        <div className="order-1 sm:order-2">
          <h2 className="display-type text-5xl leading-[0.9] text-charcoal sm:text-6xl lg:text-7xl">
            Flavor That Makes History!
          </h2>
          <p className="mt-5 font-body text-lg font-semibold text-charcoal/80 sm:text-xl">
            Every bite is bold, smoky, and unforgettable.
          </p>
        </div>
      </div>
    </section>
  );
}
