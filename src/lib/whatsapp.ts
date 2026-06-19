import type { CartItem } from "@/types";

export function whatsappNumber(raw: string): string {
  return raw.replace(/\D/g, "");
}

export function whatsappUrl(phone: string, text: string): string {
  return `https://wa.me/${whatsappNumber(phone)}?text=${encodeURIComponent(text)}`;
}

export function buildSingleProductMessage(
  name: string,
  options?: { sku?: string; url?: string; quantity?: number }
): string {
  const qty = options?.quantity && options.quantity > 1 ? ` (x${options.quantity})` : "";
  const ref = options?.sku ? `\nRéf : ${options.sku}` : "";
  const link = options?.url ? `\n${options.url}` : "";
  return `Bonjour, je suis intéressé par ce produit :\n\n• ${name}${qty}${ref}${link}\n\nMerci de me contacter pour un devis.`;
}

export function buildCartMessage(items: CartItem[], siteName: string): string {
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
  const lines = items.map((item, index) => {
    const ref = item.sku ? ` — Réf. ${item.sku}` : "";
    const qty = item.quantity > 1 ? ` x${item.quantity}` : "";
    return `${index + 1}. ${item.name}${qty}${ref}`;
  });

  return [
    `Bonjour ${siteName} 👋`,
    "",
    "Voici ma sélection pour un devis :",
    "",
    ...lines,
    "",
    `Total : ${totalQty} article${totalQty > 1 ? "s" : ""}`,
    "",
    "Merci de me confirmer la disponibilité et le prix.",
  ].join("\n");
}
