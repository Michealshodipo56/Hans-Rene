/**
 * The customer places a dessert enquiry in WhatsApp. The shop confirms
 * availability, price, fulfilment, and payment before accepting the order.
 * These contact numbers mirror the existing WhatsApp request-bag flow.
 */
const ORDER_LINES = {
  bakery: "2348087773333",
  treats: "2349044435286",
} as const;

export function whatsappOrderUrl(productName: string, category: string) {
  const recipient = category.toLowerCase() === "treats" ? ORDER_LINES.treats : ORDER_LINES.bakery;
  const message = [
    "Hello Hans & René! I'd like to order:",
    productName,
    "",
    "Please confirm the current price, availability, and pickup or delivery options. Thank you!",
  ].join("\n");
  return `https://wa.me/${recipient}?text=${encodeURIComponent(message)}`;
}
