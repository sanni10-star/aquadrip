export const siteConfig = {
  name: "Aqua Drip",
  tagline: "Votre Solution",
  slogan: "Votre Solution : Plomberie, Sanitaire, Piscine, Chauffage, Pompage, Énergie solaire, Irrigation & Isolation",
  description:
    "Aqua Drip, votre solution complète : plomberie, sanitaire, piscine, chauffage, pompage, énergie solaire, irrigation et isolation.",
  logo: "/images/logo.svg",
  url: "https://aquadrip.store",
  showPrices: false,
  phone: "+212 661 727 404",
  whatsapp: "+212661727404",
  email: "Aquadrip2021@gmail.com",
  address: "Marrakech, Maroc",
  social: {
    facebook: "https://www.facebook.com/share/1EuHssjBjV/?mibextid=wwXIfr",
    instagram: "https://www.instagram.com/aqua.drip1?utm_source=qr",
    youtube: "#",
  },
} as const;

/** Métiers / domaines d'expertise issus du logo officiel "Votre Solution" */
export const mainServices = [
  { title: "Plomberie", desc: "Installation et dépannage de réseaux d'eau", icon: "wrench", image: "/images/services/plomberie-2.png", href: "/categorie/mitigeur-lavabo" },
  { title: "Sanitaire", desc: "Équipements de salle de bain et WC", icon: "bath", image: "/images/services/sanitaire.png", href: "/categorie/salle-de-bain" },
  { title: "Piscine", desc: "Construction, traitement et entretien", icon: "waves", image: "/images/services/piscine.png", href: "/categorie/piscine" },
  { title: "Chauffage", desc: "Chaudières, chauffe-eau et radiateurs", icon: "flame", image: "/images/services/chauffage.png", href: "/categorie/chauffage" },
  { title: "Pompage", desc: "Pompes et surpresseurs performants", icon: "gauge", image: "/images/services/pompage.png", href: "/categorie/pompes" },
  { title: "Énergie solaire", desc: "Chauffe-eau et solutions photovoltaïques", icon: "sun", image: "/images/services/energie-solaire.png", href: "/categorie/chauffage" },
  { title: "Irrigation", desc: "Arrosage et gestion de l'eau au jardin", icon: "droplets", image: "/images/services/irrigation.png", href: "/categorie/jardinage" },
  { title: "Isolation", desc: "Solutions d'isolation thermique", icon: "shield", image: "/images/services/isolation.png", href: "/categorie/chauffage" },
] as const;
