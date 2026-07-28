import { useEffect, useRef, useState } from 'react';
import { IMAGES } from '@/images';

type Ingredient = {
  src: string;
  alt: string;
  // stacked position order from bottom (0) to top
  stackIndex: number;
  // scattered start transform (desktop): x%, y%, rotate, scale
  startX: number; // percentage of viewport width offset
  startY: number; // percentage of section height offset
  startRotate: number;
  startScale: number;
  // final stacked vertical offset (px) relative to center, bottom-up
  stackOffset: number;
  width: number; // px width when assembled
};

// Stack order: bottom bun → patty → cheese → tomato → onion → bacon → lettuce → top bun
const INGREDIENTS: Ingredient[] = [
  { src: IMAGES.ingredientBottomBun, alt: 'Bottom burger bun', stackIndex: 0, startX: -38, startY: 18, startRotate: -18, startScale: 1.15, stackOffset: 120, width: 300 },
  { src: IMAGES.ingredientPatty, alt: 'Grilled beef patty', stackIndex: 1, startX: 40, startY: 8, startRotate: 14, startScale: 1.1, stackOffset: 80, width: 300 },
  { src: IMAGES.ingredientCheese, alt: 'Melted cheese slice', stackIndex: 2, startX: -44, startY: -2, startRotate: -10, startScale: 1.2, stackOffset: 40, width: 300 },
  { src: IMAGES.ingredientTomato, alt: 'Fresh tomato slices', stackIndex: 3, startX: 42, startY: -12, startRotate: 16, startScale: 1.15, stackOffset: 0, width: 300 },
  { src: IMAGES.ingredientOnion, alt: 'Red onion rings', stackIndex: 4, startX: -40, startY: -22, startRotate: -14, startScale: 1.2, stackOffset: -40, width: 300 },
  { src: IMAGES.ingredientBacon, alt: 'Crispy bacon strips', stackIndex: 5, startX: 44, startY: -30, startRotate: 12, startScale: 1.1, stackOffset: -80, width: 300 },
  { src: IMAGES.ingredientLettuce, alt: 'Crisp lettuce', stackIndex: 6, startX: -36, startY: -38, startRotate: -16, startScale: 1.15, stackOffset: -120, width: 300 },
  { src: IMAGES.ingredientTopBun, alt: 'Top sesame burger bun', stackIndex: 7, startX: 38, startY: -44, startRotate: 10, startScale: 1.2, stackOffset: -160, width: 300 },
];

export function AssemblySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onMq);

    if (mq.matches) {
      setProgress(1);
      return () => mq.removeEventListener('change', onMq);
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress 0 when section top hits bottom of viewport,
      // 1 when section bottom hits top of viewport
      const total = rect.height - vh;
      const scrolled = -rect.top;
      const p = Math.min(1, Math.max(0, scrolled / total));
      setProgress(p);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mq.removeEventListener('change', onMq);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const isMobile = useIsMobile();
  const p = reducedMotion ? 1 : progress;

  return (
    <section ref={sectionRef} id="assembly" className="relative h-[160vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* Pinned oversized background text */}
        <p className="display-type scroll-headline pointer-events-none absolute inset-0 flex items-center justify-center px-4 text-center text-charcoal/10">
          SINK YOUR TEETH INTO A HOT JUICY BURGER STACKED HIGH WITH EVERY LAYER OF FLAVOR — THE BURGER THAT NEVER DISAPPOINTS.
        </p>

        {/* Ingredient layers */}
        <div className="relative h-[60vh] w-full max-w-2xl">
          {INGREDIENTS.map((ing, i) => {
            // ease the progress so assembly feels deliberate
            const eased = easeInOutCubic(
              clamp((p - i * 0.04) / (1 - i * 0.04), 0, 1)
            );
            const x = isMobile ? 0 : ing.startX * (1 - eased);
            const y = lerp(ing.startY, ing.stackOffset / 10, eased);
            const rotate = ing.startRotate * (1 - eased);
            const scale = lerp(ing.startScale, 1, eased);
            const opacity = clamp(p * 3 - i * 0.1, 0, 1);

            return (
              <img
                key={i}
                src={ing.src}
                alt={ing.alt}
                loading="lazy"
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: `${ing.width}px`,
                  transform: `translate(-50%, -50%) translate(${x}vw, ${y}vh) rotate(${rotate}deg) scale(${scale})`,
                  opacity: reducedMotion ? 1 : opacity,
                  transformOrigin: 'center center',
                  willChange: 'transform, opacity',
                }}
                className="rounded-3xl object-cover shadow-2xl"
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function useIsMobile() {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    setM(mq.matches);
    const fn = () => setM(mq.matches);
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, []);
  return m;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
