import type { NavItem } from "@/types";

export const topBarLinks = [
  { label: "Qui sommes-nous ?", href: "/qui-sommes-nous" },
  { label: "Offres d'emploi", href: "/offres-emploi" },
  { label: "Services", href: "/services" },
  { label: "Suivez votre commande", href: "/suivre-commande" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

export const mainNavigation: NavItem[] = [
  {
    label: "Toutes les catégories",
    children: [
      {
        label: "Climatisation",
        children: [{ label: "Climatiseur split", href: "/categorie/climatiseur-split" }],
      },
      {
        label: "Cuisine",
        children: [
          { label: "Robinetterie", href: "/categorie/robinetterie" },
          { label: "Éviers de cuisine", href: "/categorie/eviers-de-cuisine" },
        ],
      },
      {
        label: "Piscine",
        children: [
          { label: "Analyse de l'eau", href: "/categorie/analyse-de-leau" },
          { label: "Filtration", href: "/categorie/filtration" },
          { label: "Matériel de nettoyage", href: "/categorie/materiel-de-nettoyage" },
          { label: "Projecteurs", href: "/categorie/projecteurs" },
          { label: "Pompes piscine", href: "/categorie/pompes-piscine" },
          { label: "Traitements chimiques", href: "/categorie/traitements-chimiques" },
        ],
      },
      {
        label: "Pompes",
        children: [
          { label: "Pompe centrifuge", href: "/categorie/pompe-centrifuge" },
          { label: "Pompe circulateur", href: "/categorie/pompe-circulateur" },
          { label: "Pompe multicellulaire", href: "/categorie/pompe-multicellulaire" },
          { label: "Pompe surpresseur", href: "/categorie/pompe-surpresseur" },
          { label: "Pompe vide cave", href: "/categorie/pompe-vide-cave" },
          { label: "Accessoires pompes", href: "/categorie/accessoires-pompes" },
        ],
      },
      { label: "Jacuzzi", href: "/categorie/jacuzzi" },
      { label: "Jardinage", href: "/categorie/jardinage" },
      {
        label: "Traitement des eaux",
        children: [
          { label: "Adoucisseurs", href: "/categorie/adoucisseurs" },
          { label: "Anti Tratre", href: "/categorie/anti-tratre" },
          { label: "Cartouche", href: "/categorie/cartouche" },
          { label: "Osmoseurs", href: "/categorie/osmoseurs" },
          { label: "Porte filtres", href: "/categorie/porte-filtres" },
          { label: "Testeurs", href: "/categorie/testeurs" },
        ],
      },
    ],
  },
  {
    label: "Salle de bain",
    children: [
      {
        label: "Sanitaire",
        children: [
          { label: "Bac à Laver", href: "/categorie/bac-a-laver" },
          { label: "Baignoire", href: "/categorie/baignoire" },
          { label: "Bidet à poser", href: "/categorie/bidet-a-poser" },
          { label: "Bidet Suspendu", href: "/categorie/bidet-suspendu" },
          { label: "Bloc WC à poser", href: "/categorie/bloc-wc-a-poser" },
          { label: "Cuvette Suspendue", href: "/categorie/cuvette-suspendue" },
          { label: "Jeux de Montage", href: "/categorie/jeu-de-montage" },
          { label: "Kit WC", href: "/categorie/kit-wc" },
          { label: "Lavabos", href: "/categorie/lavabo" },
          { label: "Vasques à poser", href: "/categorie/vasque-a-poser" },
        ],
      },
      {
        label: "Mitigeurs",
        children: [
          { label: "Mitigeur Baignoire", href: "/categorie/mitigeur-baignoire" },
          { label: "Mitigeur baignoire à poser", href: "/categorie/mitigeur-baignoire-a-poser" },
          { label: "Mitigeur Bidet", href: "/categorie/mitigeur-bidet" },
          { label: "Mitigeur de Baignoire encastrable", href: "/categorie/mitigeur-de-baignoire-encastrable" },
          { label: "Mitigeur de Douche", href: "/categorie/mitigeur-de-douche" },
          { label: "Mitigeur de Douche encastrable", href: "/categorie/mitigeur-de-douche-encastrable" },
          { label: "Mitigeur Lavabo", href: "/categorie/mitigeur-lavabo" },
          { label: "Mitigeur Lavabo Haut", href: "/categorie/mitigeur-lavabo-haut" },
        ],
      },
      {
        label: "Mélangeurs",
        children: [
          { label: "Mélangeur Bidet", href: "/categorie/melangeur-bidet" },
          { label: "Mélangeur de Baignoire", href: "/categorie/melangeur-de-baignoire" },
          { label: "Mélangeur de Douche", href: "/categorie/melangeur-de-douche" },
          { label: "Mélangeur Lavabo", href: "/categorie/melangeur-lavabo" },
          { label: "Robinet Froid", href: "/categorie/robinet-froid" },
          { label: "Robinet Poussoir", href: "/categorie/robinet-poussoir" },
          { label: "Corps Encastrable", href: "/categorie/corps-encastrable" },
        ],
      },
      {
        label: "Douches",
        children: [
          { label: "Colonnes de douche", href: "/categorie/colonnes-de-douche" },
          { label: "Pommes de douche, barre et flexible", href: "/categorie/pommes-de-douche-barre-et-flexible" },
          { label: "Meubles de douche", href: "/categorie/meubles" },
          { label: "Cabines de douche", href: "/categorie/cabines-de-douche" },
          { label: "Siphon de Sol", href: "/categorie/siphon-de-sol" },
          { label: "Accessoires salle de bain", href: "/categorie/accessoires" },
        ],
      },
      {
        label: "Autres",
        children: [
          { label: "Miroirs salle de bain", href: "/categorie/miroir" },
          { label: "Accessoires", href: "/categorie/accessoires" },
        ],
      },
    ],
  },
  {
    label: "Chauffage",
    children: [
      { label: "Chauffe-eau électrique", href: "/categorie/chauffe-eau-electrique" },
      { label: "Chauffe-eau à gaz", href: "/categorie/chauffe-eau-a-gaz" },
      { label: "Chaudière électrique", href: "/categorie/chaudiere-electrique" },
      { label: "Chaudière à gaz", href: "/categorie/chaudiere-a-gaz" },
      { label: "Chauffe-eau instantané", href: "/categorie/chauffe-eau-instantane" },
      { label: "Chauffe-eau solaire", href: "/categorie/chauffe-eau-solaire" },
      { label: "Générateur Vapeur", href: "/categorie/generateur-vapeur" },
    ],
  },
];

export const brands = [
  "Zenith", "Wegay", "Vagris", "Toledo", "Temex", "Sanyaccess", "Sanindusa",
  "S4Y", "Rolin", "Robimed", "Refcold", "Ravena", "Pulsar", "Perla", "Orona",
  "Orfesa", "Momali", "Megalife", "MC POLOO", "Luigi", "LG", "Kuzco Lighting",
  "Kospel", "HADDON ENGLAND", "GS", "Goslar", "Gebomed", "Gardena", "Garan",
  "Franke", "Firmer", "Ferroli", "Ferrari group", "Fairland", "Faensa", "ECO",
  "Clever", "Beka", "Armatura", "Aquazen", "Aquavit", "AL-KO", "Aguamix", "Sanili", "Rosca",
];

export const heroSliderSlides = [
  {
    title: "Robinetterie élégante pour cuisine",
    subtitle: "Alliez performance et design",
    cta: "Explorer la collection",
    href: "/categorie/robinetterie",
    image: "/images/home/slide-cuisine.webp",
    overlayColor: "rgba(80, 60, 40, 0.08)",
  },
  {
    title: "Sanitaires suspendus haut de gamme",
    subtitle: "Élégance, confort et gain d'espace",
    cta: "Découvrir les produits",
    href: "/categorie/cuvette-suspendue",
    image: "/images/home/slide-sanitaires.webp",
    overlayColor: "rgba(139, 109, 76, 0.08)",
  },
];

export const heatingPromo = {
  title: "Chauffage économique",
  badge: "Offre spéciale",
  desc: "Jusqu'à -30% sur notre sélection de Pompes à Chaleur et Chauffe-eau.",
  href: "/categorie/chauffe-eau-electrique",
  image: "/images/home/promo-chauffage.webp",
};

export const heroSlides = heroSliderSlides;

export const featuredCategories = [
  { name: "Accessoires", slug: "accessoires", image: "/images/home/cat-accessoires.webp" },
  { name: "Chauffe-eau électrique", slug: "chauffe-eau-electrique", image: "/images/home/cat-chauffe-eau.webp" },
  { name: "Éviers de cuisine", slug: "eviers-de-cuisine", image: "/images/home/cat-eviers.webp" },
  { name: "Mitigeur Lavabo", slug: "mitigeur-lavabo", image: "/images/home/cat-mitigeur.webp" },
  { name: "Bloc WC à poser", slug: "bloc-wc-a-poser", image: "/images/home/cat-wc.webp" },
  { name: "Jeu de Montage", slug: "jeu-de-montage", image: "/images/home/cat-montage.webp" },
  { name: "Meubles", slug: "meubles", image: "/images/home/cat-meubles.webp" },
  { name: "Osmoseurs", slug: "osmoseurs", image: "/images/home/cat-osmoseurs.webp" },
];

export const universeCategories = [
  { name: "Traitement des eaux", slug: "traitement-des-eaux", image: "/images/univers/traitement-eaux.webp" },
  { name: "Salle de bain",       slug: "salle-de-bain",       image: "/images/univers/salle-de-bain.webp" },
  { name: "Pompes",              slug: "pompes",              image: "/images/univers/pompes.webp" },
  { name: "Piscine",             slug: "piscine",             image: "/images/univers/piscine.webp" },
  { name: "Jardinage",           slug: "jardinage",           image: "/images/univers/jardinage.webp" },
  { name: "Jacuzzi",             slug: "jacuzzi",             image: "/images/univers/jacuzzi.webp" },
  { name: "Cuisine",             slug: "cuisine",             image: "/images/univers/cuisine.webp" },
  { name: "Climatisation",       slug: "climatisation",       image: "/images/univers/climatisation.webp" },
  { name: "Chauffage",           slug: "chauffage",           image: "/images/univers/chauffage.webp" },
];

export const services = [
  { title: "Livraison rapide garantie", desc: "Chez vous en un éclair", icon: "truck" },
  { title: "Paiement 100 % sécurisé", desc: "Confiance et tranquillité assurées", icon: "lock" },
  { title: "Prix imbattables garantis", desc: "Les meilleures offres du marché", icon: "tag" },
  { title: "Service client expert", desc: "Conseils pro et réactifs", icon: "headphones" },
  { title: "Uniquement chez nous", desc: "Sélection haut de gamme unique", icon: "star" },
];

export const blogArticles = [
  { title: "Climatiseur gainable : guide complet, installation et prix au Maroc", slug: "climatiseur-gainable", image: "/images/blog/climatiseur-gainable.jpg" },
  { title: "Plaque Induction Encastrable : Guide d'Achat Complet 2026", slug: "plaque-induction", image: "/images/blog/plaque-induction.jpg" },
  { title: "Robot piscine fond et parois : guide complet pour choisir le meilleur modèle", slug: "robot-piscine", image: "/images/blog/robot-piscine.jpg" },
  { title: "Receveur de douche à poser : dimensions, matériaux et prix 2026", slug: "receveur-douche", image: "/images/blog/receveur-douche.jpg" },
  { title: "Robinet mural cuisine : installation et avantages", slug: "robinet-mural-cuisine", image: "/images/blog/robinet-mural.jpg" },
  { title: "Plancher chauffant électrique : installation et coût au m²", slug: "plancher-chauffant", image: "/images/blog/plancher-chauffant.jpg" },
  { title: "Tuyau arrosage enterré : guide complet d'installation et d'entretien", slug: "tuyau-arrosage", image: "/images/blog/tuyau-arrosage.jpg" },
  { title: "Thermostat connecté : économies réelles et retour sur investissement", slug: "thermostat-connecte", image: "/images/blog/thermostat-connecte.jpg" },
];

export const homepageProductSlugs = {
  topRated: [
    "systeme-dosmose-inverse-aquaphor-ro-101s",
    "osmoseur-5-etapes-aguaplusro",
    "aquavit-bloc-wc-a-poser-gris-mat",
    "chauffe-eau-electrique-slim-silver-30-l",
  ],
  bathroom: [
    "mitigeur-vasque-a-poser-gold-mat-temex",
    "mitigeur-lavabo-haut-gold-mat-temex",
    "douchette-wc-hansgrohe-bidette-s-noir-mat",
    "corps-dencastrement-hansgrohe-bidet",
    "douchette-wc-hansgrohe-bidette-s-29232000",
    "mitigeur-lavabo-encastre-mural-hansgrohe-2",
    "mitigeur-lavabo-encastre-mural-hansgrohe",
    "robinet-mural-long-pour-hammam-chrome-wegay",
    "robinet-mural-long-pour-hammam-gold-wegay",
    "roca-mitigeur-baignoire-jasper",
  ],
  wcSuspendus: [
    "cuvette-suspend-icone-turbo-flash-geberit",
    "cuvette-suspendue-selnova-premium-geberit",
    "cuvette-suspendue-bardage-blanc",
    "cuvette-suspendue-olympia-sanimed",
    "knidos-bloc-wc-suspendu-anthracite",
    "geberit-cuvette-suspendu-icon-rimfreeabattant",
    "ariston-chauffe-eau-electrique-velis-evo-blanc-50l",
  ],
  bestSellers: [
    "sel-adoucisseur-25kg",
    "tatay-porte-balai-flat-mural",
    "porcher-lavabo-collectif-95-cm-blanc",
    "seche-mains-automatique-blanc-armatura",
    "cartouche-resine",
    "rolin-corps-pour-mitigeur",
    "antialgue-liquide-5l-astral",
    "cartouche-charbon-actif",
  ],
  newArrivals: [
    "chauffe-eau-solaire-bosch-3000-tss",
    "climatiseur-lg-dual-inverter-wifi-24000-btu",
    "climatiseur-sanili-9000-24000-btu-systeme-inverter",
    "bloc-wc-noir-mat-faensa-premium-marrakech",
    "bidet-a-poser-rond-sanindusa-premium-luxe",
    "vasque-hamam-marbre-noir-vagris-baldi-luxe",
    "vasque-a-poser-noir-marbre-aquazen-650mad",
    "vasque-a-poser-beige-clair-aquazen",
    "bidet-a-poser-ronde-sanindusa-ceramique",
    "bloc-wc-a-poser-noir-mat-sanindusa",
    "vasque-a-poser-gris-clair-marbre-aquazen",
    "vasque-hamam-marbre-gris-baldi-vagris",
    "lavabo-vertical-carre-beka-42x41x86",
    "caniveau-douche-chrome-ravena-50cm-premium",
    "bloc-wc-a-poser-beka-blanc-dual-flush",
    "canniveau-slim-40x28-acier-inoxydable",
    "miroir-led-salle-de-bain-120x60",
    "baignoire-ilot-en-pierre-stamford-cannelee",
    "reparateur-de-tuyau-gardena-19-mm-18233-20",
    "nez-de-robinet-articule-gardena-26-5-mm",
    "nez-de-robinet-gardena-26-5-mm",
    "set-de-base-gardena-18296-20",
  ],
};
