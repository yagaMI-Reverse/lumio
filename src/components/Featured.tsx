import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import { featured, type Product } from "./data";

type Props = { onAdd: (p: Product) => void };

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

function Tile({ product, onAdd, className }: { product: Product; onAdd: (p: Product) => void; className?: string }) {
  return (
    <article
      className={`card-zoom group relative flex flex-col overflow-hidden rounded-xl3 border border-line bg-sand/40 ${className ?? ""}`}
    >
      <div className="relative flex-1 overflow-hidden">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <span className="absolute left-4 top-4 rounded-full bg-paper/85 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-widest2 text-ink backdrop-blur-sm">
          {product.category}
        </span>
        <button
          type="button"
          onClick={() => onAdd(product)}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-forest text-paper opacity-0 shadow-lift transition-all duration-300 ease-smooth hover:bg-forest-deep group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
        >
          <Plus className="h-5 w-5" strokeWidth={1.8} />
        </button>
      </div>
      <div className="flex items-end justify-between gap-3 p-5">
        <div>
          <h3 className="font-serif text-lg leading-tight">{product.name}</h3>
          <p className="mt-1 text-sm text-mute">{product.tagline}</p>
        </div>
        <p className="font-medium tabular-nums">{money(product.price)}</p>
      </div>
    </article>
  );
}

export default function Featured({ onAdd }: Props) {
  return (
    <section id="featured" className="container-px scroll-mt-24 py-20 md:py-28">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">
              <span className="h-px w-6 bg-clay" aria-hidden="true" />
              Featured
            </span>
            <h2 className="mt-4 font-serif text-headline font-medium text-balance">
              The pieces we&rsquo;re proud of
            </h2>
          </div>
          <a href="#bestsellers" className="text-sm text-mute underline-offset-4 hover:text-ink hover:underline">
            View all products
          </a>
        </div>
      </Reveal>

      {/* Bento: varied tile sizes on a 12-col / 4-row grid */}
      <Reveal delay={0.1}>
        <div className="mt-10 grid auto-rows-[200px] grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-12 lg:grid-rows-2">
          <Tile product={featured[0]} onAdd={onAdd} className="col-span-2 row-span-2 lg:col-span-6" />
          <Tile product={featured[1]} onAdd={onAdd} className="col-span-1 row-span-1 lg:col-span-3" />
          <Tile product={featured[2]} onAdd={onAdd} className="col-span-1 row-span-1 lg:col-span-3" />
          <Tile product={featured[3]} onAdd={onAdd} className="col-span-1 row-span-1 lg:col-span-3" />
          <Tile product={featured[4]} onAdd={onAdd} className="col-span-1 row-span-1 lg:col-span-3" />
        </div>
      </Reveal>
    </section>
  );
}
