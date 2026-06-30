import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import { bestsellers, type Product } from "./data";

type Props = { onAdd: (p: Product) => void };

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function Bestsellers({ onAdd }: Props) {
  return (
    <section id="bestsellers" className="container-px scroll-mt-24 py-20 md:py-28">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">
              <span className="h-px w-6 bg-clay" aria-hidden="true" />
              Bestsellers
            </span>
            <h2 className="mt-4 font-serif text-headline font-medium text-balance">
              Loved by 12,000+ people
            </h2>
          </div>
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {bestsellers.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <article className="card-zoom group flex h-full flex-col overflow-hidden rounded-xl3 border border-line bg-paper">
              <div className="relative aspect-square overflow-hidden bg-sand/40">
                <img src={p.image} alt={p.alt} loading="lazy" className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => onAdd(p)}
                  aria-label={`Add ${p.name} to cart`}
                  className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-paper/90 text-ink opacity-0 shadow-soft transition-all duration-300 ease-smooth hover:bg-forest hover:text-paper group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-medium leading-tight">{p.name}</h3>
                <p className="mt-1 text-sm text-mute">{p.tagline}</p>
                <p className="mt-3 font-medium tabular-nums">{money(p.price)}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
