import { IMAGES } from '@/images';

export function FooterStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-8">
      <div className="relative overflow-hidden rounded-5xl bg-tomato p-8 sm:p-12">
        <h3 className="display-type max-w-[16ch] text-4xl leading-[0.95] text-cream sm:text-5xl lg:text-6xl">
          Crispy golden fries included always.
        </h3>
        <img
          src={IMAGES.fries}
          alt="Golden crispy french fries"
          className="absolute -bottom-10 -right-10 h-40 w-56 rounded-3xl object-cover sm:-bottom-16 sm:-right-16 sm:h-56 sm:w-72"
          loading="lazy"
        />
      </div>
    </section>
  );
}
