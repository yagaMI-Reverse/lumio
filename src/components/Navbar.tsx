import { useEffect, useState } from "react";
import { ShoppingBag, Search, Menu, X } from "lucide-react";

type Props = {
  cartCount: number;
  onOpenCart: () => void;
};

const links = [
  { label: "Shop", href: "#featured" },
  { label: "Categories", href: "#categories" },
  { label: "Bestsellers", href: "#bestsellers" },
  { label: "Story", href: "#story" },
];

export default function Navbar({ cartCount, onOpenCart }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-smooth ${
        scrolled
          ? "border-b border-line bg-paper/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="container-px flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="flex items-baseline gap-1.5" aria-label="Lumio home">
          <span className="font-serif text-2xl font-medium tracking-tight">Lumio</span>
          <span className="h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-sm text-mute transition-colors duration-200 hover:text-ink
                           after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-forest
                           after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Search products"
            className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-sand"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart, ${cartCount} item${cartCount === 1 ? "" : "s"}`}
            className="relative grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-sand"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-forest px-1 text-[10px] font-semibold text-paper">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-sand md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" strokeWidth={1.6} /> : <Menu className="h-5 w-5" strokeWidth={1.6} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-line bg-paper md:hidden">
          <ul className="container-px flex flex-col py-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-base text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
