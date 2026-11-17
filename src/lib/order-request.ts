export type CartLine = { slug: string; quantity: number };
export const CART_KEY = "hans-rene-order-request-v1";
export const CART_EVENT = "hans-rene-cart-updated";

export function readCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw.filter((line): line is CartLine =>
      typeof line?.slug === "string" && /^[a-z0-9-]+$/.test(line.slug) &&
      Number.isInteger(line.quantity) && line.quantity > 0 && line.quantity <= 99
    );
  } catch { return []; }
}

export function writeCart(lines: CartLine[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event(CART_EVENT));
}

export function addToCart(slug: string) {
  const lines = readCart();
  const existing = lines.find(line => line.slug === slug);
  if (existing) existing.quantity = Math.min(99, existing.quantity + 1);
  else lines.push({ slug, quantity: 1 });
  writeCart(lines);
}
