import { IMAGES } from '@/images';

export function Testimonial() {
  return (
    <section id="review" className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-16">
      <div className="grid items-center gap-6 rounded-5xl bg-gold p-6 sm:grid-cols-[auto_1fr_auto] sm:p-10">
        <img
          src={IMAGES.customer}
          alt="Portrait of customer Jordan Casey"
          className="h-28 w-28 rounded-4xl object-cover shadow-lg sm:h-36 sm:w-36"
          loading="lazy"
        />
        <div className="sm:pr-4">
          <blockquote className="display-type text-2xl leading-[1.05] text-charcoal sm:text-3xl lg:text-4xl">
            "Hands down, the best burger I've ever had. Perfectly grilled and bursting with flavor."
          </blockquote>
          <p className="mt-3 font-body text-sm font-bold text-charcoal/70">
            — Jordan Casey
          </p>
        </div>
        <div className="justify-self-end font-body text-sm font-bold text-charcoal/70">
          1/5
        </div>
      </div>
    </section>
  );
}
