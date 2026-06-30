import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { categories } from "./data";

export default function Categories() {
  return (
    <section id="categories" className="bg-sand/40 scroll-mt-24 py-20 md:py-28">
      <div className="container-px">
        <Reveal>
          <span className="eyebrow">
            <span className="h-px w-6 bg-clay" aria-hidden="true" />
            Browse
          </span>
          <h2 className="mt-4 max-w-xl font-serif text-headline font-medium text-balance">
            Find your category
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.06}>
              <a
                href="#featured"
                className="card-zoom group relative block h-72 overflow-hidden rounded-xl3 border border-line"
                aria-label={`Shop ${c.name}`}
              >
                <img src={c.image} alt={c.alt} loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <div>
                    <p className="font-serif text-xl text-paper">{c.name}</p>
                    <p className="text-sm text-paper/75">{c.blurb}</p>
                  </div>
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-paper/90 text-ink transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
