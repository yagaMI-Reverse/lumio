import Reveal from "./Reveal";

export default function Story() {
  return (
    <section id="story" className="scroll-mt-24 bg-forest text-paper">
      <div className="container-px grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <div className="card-zoom overflow-hidden rounded-xl3">
            <img
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1100&q=80"
              alt="Workbench with carefully arranged electronic components and tools"
              loading="lazy"
              className="aspect-[5/4] w-full object-cover"
            />
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="eyebrow text-paper/60">
              <span className="h-px w-6 bg-clay" aria-hidden="true" />
              The Lumio story
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <blockquote className="mt-6 font-serif text-3xl font-medium leading-snug text-balance md:text-4xl">
              &ldquo;We started Lumio because the things we lived with deserved more care than the
              landfill they were destined for.&rdquo;
            </blockquote>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md leading-relaxed text-paper/75">
              From a small Copenhagen studio in 2019, we design electronics the way a cabinetmaker
              builds a chair — slowly, honestly, and to be handed down. Every product is drawn,
              prototyped and tested in-house, then made with suppliers we know by name.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex gap-10">
              <div>
                <p className="font-serif text-3xl">2019</p>
                <p className="text-sm text-paper/60">Founded in Copenhagen</p>
              </div>
              <div>
                <p className="font-serif text-3xl">38</p>
                <p className="text-sm text-paper/60">Considered products</p>
              </div>
              <div>
                <p className="font-serif text-3xl">100%</p>
                <p className="text-sm text-paper/60">Repairable range</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
