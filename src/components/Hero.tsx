import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";

const fade = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 },
  }),
};

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-paper bg-grain pt-28 md:pt-36">
      <div className="container-px grid gap-10 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
        {/* Copy */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <motion.span custom={0} variants={fade} initial="hidden" animate="show" className="eyebrow">
            <span className="h-px w-6 bg-clay" aria-hidden="true" />
            New season · 2026
          </motion.span>

          <motion.h1
            custom={1}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-5 font-serif text-display font-medium text-balance"
          >
            Objects of
            <br />
            <span className="italic text-forest">considered</span> design.
          </motion.h1>

          <motion.p
            custom={2}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-md text-base leading-relaxed text-mute"
          >
            Sound, light and devices engineered with restraint — built to last, and made to
            live beautifully in the spaces you love.
          </motion.p>

          <motion.div
            custom={3}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href="#featured" className="btn-primary">
              Shop the collection
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
            </a>
            <a href="#story" className="btn-ghost">
              Our story
            </a>
          </motion.div>

          <motion.div
            custom={4}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-10 flex items-center gap-6"
          >
            <div className="flex items-center gap-1.5">
              <div className="flex" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-clay text-clay" strokeWidth={0} />
                ))}
              </div>
              <span className="text-sm text-mute">
                <span className="font-medium text-ink">4.9</span> · 12,400 reviews
              </span>
            </div>
            <span className="hidden text-sm text-mute sm:inline">Free 2-year warranty</span>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          custom={2}
          variants={fade}
          initial="hidden"
          animate="show"
          className="relative lg:col-span-6"
        >
          <div className="card-zoom relative overflow-hidden rounded-xl3 shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=80"
              alt="Premium over-ear headphones photographed on a warm neutral backdrop"
              className="aspect-[4/5] w-full object-cover sm:aspect-[16/12] lg:aspect-[4/5]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/55 to-transparent p-6">
              <p className="font-serif text-lg text-paper">Echo Pro Headphones</p>
              <p className="text-sm text-paper/80">Active noise cancelling · $460</p>
            </div>
          </div>

          {/* Floating spec chip */}
          <div className="absolute -left-4 top-8 hidden rounded-xl2 border border-line bg-paper/90 px-4 py-3 shadow-soft backdrop-blur-sm sm:block">
            <p className="text-[0.7rem] uppercase tracking-widest2 text-mute">Battery</p>
            <p className="font-serif text-xl">40 hrs</p>
          </div>
        </motion.div>
      </div>

      {/* Marquee strip */}
      <div className="border-y border-line bg-sand/60">
        <div className="container-px flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-4 text-sm text-mute">
          <span>Carbon-neutral shipping</span>
          <span className="hidden h-1 w-1 rounded-full bg-line sm:inline" aria-hidden="true" />
          <span>Repairable by design</span>
          <span className="hidden h-1 w-1 rounded-full bg-line sm:inline" aria-hidden="true" />
          <span>30-day returns</span>
          <span className="hidden h-1 w-1 rounded-full bg-line sm:inline" aria-hidden="true" />
          <span>Designed in Copenhagen</span>
        </div>
      </div>
    </section>
  );
}
