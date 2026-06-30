// Shared content + types for the Lumio storefront.
// Images are Unsplash URLs sized for the web; alt text lives alongside each item.

export type Product = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: string;
  image: string;
  alt: string;
};

const img = (id: string, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const featured: Product[] = [
  {
    id: "aura-01",
    name: "Aura Table Lamp",
    tagline: "Warm dimmable glow, machined aluminium",
    price: 320,
    category: "Light",
    image: img("photo-1507473885765-e6ed057f782c", 1200),
    alt: "Minimal aluminium table lamp casting a warm glow on a desk",
  },
  {
    id: "echo-pro",
    name: "Echo Pro Headphones",
    tagline: "Active noise cancelling, 40-hour battery",
    price: 460,
    category: "Sound",
    image: img("photo-1505740420928-5e560c06d30e", 1000),
    alt: "Over-ear headphones resting on a neutral surface",
  },
  {
    id: "monolith-spk",
    name: "Monolith Speaker",
    tagline: "Room-filling sound, oak and felt body",
    price: 540,
    category: "Sound",
    image: img("photo-1545454675-3531b543be5d", 900),
    alt: "Compact wooden wireless speaker on a side table",
  },
  {
    id: "field-cam",
    name: "Field Compact Camera",
    tagline: "Pocket mirrorless, prime 28mm",
    price: 890,
    category: "Capture",
    image: img("photo-1516035069371-29a1b244cc32", 900),
    alt: "Compact mirrorless camera held in one hand",
  },
  {
    id: "pulse-watch",
    name: "Pulse Smartwatch",
    tagline: "Sapphire glass, titanium case",
    price: 410,
    category: "Wear",
    image: img("photo-1523275335684-37898b6baf30", 900),
    alt: "Minimal smartwatch with a leather band on a white surface",
  },
];

export const bestsellers: Product[] = [
  {
    id: "drift-buds",
    name: "Drift Earbuds",
    tagline: "Featherweight, spatial audio",
    price: 190,
    category: "Sound",
    image: img("photo-1590658268037-6bf12165a8df", 800),
    alt: "Wireless earbuds in an open charging case",
  },
  {
    id: "halo-charger",
    name: "Halo Charge Pad",
    tagline: "Triple wireless, stone finish",
    price: 120,
    category: "Power",
    image: img("photo-1583863788434-e58a36330cf0", 800),
    alt: "Wireless charging pad with a smartphone resting on it",
  },
  {
    id: "lumen-keyboard",
    name: "Lumen Keyboard",
    tagline: "Low-profile, hot-swap switches",
    price: 240,
    category: "Desk",
    image: img("photo-1587829741301-dc798b83add3", 800),
    alt: "Minimal mechanical keyboard on a wooden desk",
  },
  {
    id: "north-stand",
    name: "North Laptop Stand",
    tagline: "Anodised aluminium, silent hinge",
    price: 150,
    category: "Desk",
    image: img("photo-1527443224154-c4a3942d3acf", 800),
    alt: "Aluminium laptop stand holding an open laptop",
  },
];

export const categories = [
  {
    name: "Sound",
    blurb: "Headphones, speakers, earbuds",
    image: img("photo-1484704849700-f032a568e944", 900),
    alt: "Premium headphones photographed on a soft background",
  },
  {
    name: "Light",
    blurb: "Lamps, ambient, portable",
    image: img("photo-1513506003901-1e6a229e2d15", 900),
    alt: "Sculptural lamp glowing in a calm interior",
  },
  {
    name: "Capture",
    blurb: "Cameras, lenses, accessories",
    image: img("photo-1502920917128-1aa500764cbd", 900),
    alt: "Compact camera on a textured surface",
  },
  {
    name: "Desk",
    blurb: "Keyboards, stands, organisers",
    image: img("photo-1593062096033-9a26b09da705", 900),
    alt: "Tidy minimal desk setup with accessories",
  },
];

export type CartItem = { product: Product; qty: number };

export const initialCart: CartItem[] = [
  { product: featured[1], qty: 1 },
  { product: bestsellers[0], qty: 2 },
];
