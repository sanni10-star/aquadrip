import type { Metadata } from "next";
import { CartPageClient } from "@/components/cart/CartPageClient";

export const metadata: Metadata = {
  title: "Mon panier devis",
  description: "Constituez votre sélection et envoyez-la sur WhatsApp pour un devis personnalisé.",
};

export default function PanierPage() {
  return (
    <div className="container-site">
      <CartPageClient />
    </div>
  );
}
