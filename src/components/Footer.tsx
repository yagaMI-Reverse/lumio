import { Instagram, Twitter, Youtube } from "lucide-react";

const columns = [
  {
    title: "Shop",
    links: ["Sound", "Light", "Capture", "Desk", "Gift cards"],
  },
  {
    title: "Company",
    links: ["Our story", "Sustainability", "Press", "Careers", "Stores"],
  },
  {
    title: "Support",
    links: ["Help centre", "Shipping", "Returns", "Warranty", "Contact"],
  },
];

const socials = [
  { icon: Instagram, label: "Instagram" },
  { icon: Twitter, label: "Twitter" },
  { icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="container-px py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#top" className="flex items-baseline gap-1.5" aria-label="Lumio home">
              <span className="font-serif text-2xl font-medium tracking-tight">Lumio</span>
              <span className="h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">
              Premium design electronics, made to last and made to live beautifully in your space.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#top"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink/30 hover:bg-sand"
                >
                  <s.icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[0.7rem] font-semibold uppercase tracking-widest2 text-mute">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#top"
                        className="text-sm text-ink/80 underline-offset-4 transition-colors hover:text-ink hover:underline"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-sm text-mute sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Lumio Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#top" className="hover:text-ink">Privacy</a>
            <a href="#top" className="hover:text-ink">Terms</a>
            <a href="#top" className="hover:text-ink">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
