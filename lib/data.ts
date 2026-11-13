export const NAV_LEFT = [
  { label: "Gelato", href: "#menu" },
  { label: "Cakes", href: "#menu" },
  { label: "Treats", href: "#menu" },
  { label: "Loaves", href: "#menu" },
  { label: "Events", href: "#collection" },
  { label: "Merch", href: "#collection" },
] as const;

export const NAV_RIGHT = [
  { label: "Locate Us", href: "#location" },
  { label: "Gift Card", href: "#location" },
  { label: "Our Story", href: "#categories" },
  { label: "Shop", href: "#menu" },
] as const;

export const STATS = [
  { value: 100, suffix: "+", lines: ["Sweet", "Creations"] },
  { value: null, big: "Baked", lines: ["Fresh Daily"] },
  { value: null, big: "Premium", lines: ["Ingredients"] },
] as const;

export const CATEGORIES = [
  { label: "Gelato", icon: "gelato" },
  { label: "Cakes", icon: "cake" },
  { label: "Pastries", icon: "pastry" },
] as const;

export const PROMO_TABS = ["Shop", "Bestsellers", "New Arrivals", "About"] as const;

export const MENU_ITEMS = [
  { title: "Gelato", price: "₦2,500", image: "/images/menu-gelato.webp", w: 900, h: 662 },
  { title: "Cakes", price: "₦12,000", image: "/images/menu-cake.webp", w: 900, h: 675 },
  { title: "Pastries", price: "₦2,500", image: "/images/menu-croissant.webp", w: 900, h: 610 },
  { title: "Loaves", price: "₦3,500", image: "/images/menu-loaf.webp", w: 900, h: 659 },
  { title: "Cupcakes", price: "₦1,800", image: "/images/banner-cupcakes.webp", w: 900, h: 617 },
  { title: "Treats", price: "₦1,500", image: "/images/hero-cookies.webp", w: 817, h: 768 },
] as const;

export const TESTIMONIALS = [
  {
    name: "Amaka O.",
    avatar: "/images/avatar-amaka.webp",
    quote:
      "The gelato is incredibly creamy and the cakes are always fresh. Hans & René is my go-to for sweet treats!",
  },
  {
    name: "David E.",
    avatar: "/images/avatar-david.webp",
    quote:
      "Every treat feels premium. The flavors are rich, and the quality is consistently amazing.",
  },
] as const;
