import { Leaf, Wrench, Truck, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";

const values = [
  {
    icon: Leaf,
    title: "Made to last",
    body: "Honest materials — aluminium, oak, glass — chosen to age gracefully, not to be replaced.",
  },
  {
    icon: Wrench,
    title: "Repairable by design",
    body: "Modular internals and a lifetime parts store. Fix it, don't bin it.",
  },
  {
    icon: Truck,
    title: "Carbon-neutral delivery",
    body: "Every order ships plastic-free and fully offset, worldwide.",
  },
  {
    icon: ShieldCheck,
    title: "Two-year warranty",
    body: "Real human support and a no-fuss promise on every Lumio device.",
  },
];

export default function Values() {
  return (
    <section className="container-px py-20 md:py-28">
      <Reveal>
        <div className="max-w-2xl">
          <span className="eyebrow">
            <span className="h-px w-6 bg-clay" aria-hidden="true" />
            Why Lumio
          </span>
          <h2 className="mt-4 font-serif text-headline font-medium text-balance">
            Less, but better — in everything we ship
          </h2>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-px overflow-hidden rounded-xl3 border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.06} className="bg-paper">
            <div className="flex h-full flex-col gap-4 p-7">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-forest-tint text-forest">
                <v.icon className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <h3 className="font-serif text-lg">{v.title}</h3>
              <p className="text-sm leading-relaxed text-mute">{v.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
