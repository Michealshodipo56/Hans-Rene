import { collections, store } from "@/lib/design";

/** Curated local snapshot of the public WooCommerce Store API, 16 November 2026.
 * Descriptions are the official plain-text copy. Prices are NGN, not minor units.
 * Replace this adapter with a validated live feed when commerce integration is scoped.
 */
export type CollectionName = (typeof collections)[number]["name"];
export type ProductKind =
  "Gelato" | "Sorbet" | "Cakes" | "Cupcakes" | "Pastries" | "Loaves" | "Treats";
export type ExplorerProduct = {
  id: string;
  name: string;
  collection: CollectionName;
  kind: ProductKind;
  image: string;
  alt: string;
  description: string;
  price: number;
  maxPrice?: number;
  available: boolean;
};
export const catalogueDate = "16 November 2026";
export const explorerProducts: ExplorerProduct[] = [
  {
    id: "pistachio",
    name: "Pistachio Gelato",
    collection: "Gelato",
    kind: "Gelato",
    image: "pistachio",
    alt: "Pistachio gelato on a cone, with chopped pistachios",
    description:
      "Cream-based gelato with the nutty and earthy taste of Pistachio.",
    price: 4000,
    available: true,
  },
  {
    id: "hazelnut",
    name: "Hazelnut Gelato",
    collection: "Gelato",
    kind: "Gelato",
    image: "hazelnut",
    alt: "Hazelnut gelato on a cone against a pink background",
    description:
      "Rich and nutty, hazelnut gelato combined with sweet and crunchy roasted hazelnuts.",
    price: 4000,
    available: true,
  },
  {
    id: "zobo",
    name: "Zobo Sorbet",
    collection: "Gelato",
    kind: "Sorbet",
    image: "zobo",
    alt: "Deep pink Zobo sorbet on a cone",
    description:
      "A rich, vibrant sorbet made from local hibiscus flowers with a tart and floral flavor.",
    price: 4000,
    available: true,
  },
  {
    id: "agbalumo",
    name: "Agbalumo Sorbet",
    collection: "Gelato",
    kind: "Sorbet",
    image: "agbalumo",
    alt: "Agbalumo sorbet on a cone",
    description:
      "A tropical treat made with local star apple, blending sweet and tangy flavors into a refreshing sorbet.",
    price: 4000,
    available: true,
  },
  {
    id: "carrot-cake",
    name: "Carrot Cake",
    collection: "Cakes",
    kind: "Cakes",
    image: "cake",
    alt: "Carrot cake with cream cheese frosting and carrot curls",
    description:
      "A perfect balance of cream cheese frosting with moist, tender carrot cake spiced with cinnamon and nutmeg.",
    price: 75000,
    maxPrice: 145000,
    available: true,
  },
  {
    id: "salted-caramel-cupcake",
    name: "Salted Caramel Cupcake",
    collection: "Cakes",
    kind: "Cupcakes",
    image: "cupcake",
    alt: "Salted caramel cupcake with rich chocolate icing",
    description:
      "A chocolate cupcake infused with homemade sea salt caramel, topped with rich chocolate icing and an extra drizzle of salted caramel.",
    price: 2500,
    available: true,
  },
  {
    id: "brownie",
    name: "Chocolate Brownie",
    collection: "Pastries",
    kind: "Pastries",
    image: "brownie",
    alt: "A rich chocolate brownie",
    description:
      "Decadent chocolate brownies that are rich, fudgy, and irresistibly melt-in-your-mouth delicious.",
    price: 3500,
    available: true,
  },
  {
    id: "glazed-doughnuts",
    name: "Glazed Doughnuts",
    collection: "Pastries",
    kind: "Pastries",
    image: "doughnut",
    alt: "A glazed doughnut against a pale green background",
    description:
      "Incredibly fluffy doughnut treat glazed with a special mix of icing sugar.",
    price: 3200,
    available: false,
  },
  {
    id: "banana-loaf",
    name: "Banana Loaf",
    collection: "Loaves",
    kind: "Loaves",
    image: "loaf",
    alt: "Banana loaf topped with banana slices",
    description: "Delicious loaf cake made using ripe bananas.",
    price: 15500,
    available: true,
  },
  {
    id: "lemon-loaf",
    name: "Lemon Loaf",
    collection: "Loaves",
    kind: "Loaves",
    image: "lemon-loaf",
    alt: "Lemon loaf with lemon icing and zest",
    description:
      "Incredibly moist cake made with fresh lemon juice topped with lemon icing and zest.",
    price: 15500,
    available: true,
  },
  {
    id: "chocolate-chip-cookie",
    name: "Chocolate Chip Cookie",
    collection: "Treats",
    kind: "Treats",
    image: "chocolate-chip-cookie",
    alt: "A chocolate chip cookie",
    description:
      "Crisp edges, a chewy center, and the perfect sprinkle of chocolate chips. Classic, but always a favorite!",
    price: 3500,
    available: true,
  },
  {
    id: "sticky-toffee-pudding",
    name: "Sticky Toffee Pudding",
    collection: "Treats",
    kind: "Treats",
    image: "sticky-toffee-pudding",
    alt: "Sticky toffee pudding with toffee sauce",
    description:
      "A rich, date-filled sponge cake drizzled in gooey toffee sauce for that warm, sweet indulgence you crave.",
    price: 5500,
    available: true,
  },
];

export const collectionEditorial: Record<
  CollectionName,
  { title: string; caption: string }
> = {
  Gelato: {
    title: "A scoop of\nthe good life.",
    caption: "From Italian craft to flavours that feel like home.",
  },
  Cakes: {
    title: "Make a little\noccasion.",
    caption: "A centrepiece. A candle. A very good reason to gather.",
  },
  Pastries: {
    title: "Just one\nmore bite.",
    caption: "For coffee breaks that deserve something special.",
  },
  Loaves: {
    title: "Comfort,\nby the slice.",
    caption: "A little something for now. Another slice for later.",
  },
  Treats: {
    title: "Small things.\nBig smiles.",
    caption: "The sweetest way to make an ordinary day your own.",
  },
};
export const productUrl = (product: ExplorerProduct) =>
  `${store}product/${product.id}/`;
export const productPrice = (product: ExplorerProduct, range = false) => {
  const money = (value: number) => "₦" + value.toLocaleString("en-NG");
  return product.maxPrice
    ? range
      ? `${money(product.price)}–${money(product.maxPrice)}`
      : `From ${money(product.price)}`
    : money(product.price);
};
export function productsFor(collection: CollectionName, filter = "All") {
  return explorerProducts.filter(
    (p) =>
      p.collection === collection && (filter === "All" || p.kind === filter),
  );
}
