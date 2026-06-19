import fs from "fs";

const products = JSON.parse(fs.readFileSync("src/data/products.json", "utf8"));
const categories = JSON.parse(fs.readFileSync("src/data/categories.json", "utf8"));
const nav = fs.readFileSync("src/data/navigation.ts", "utf8");

const productSlugs = new Set(products.map((p) => p.slug));
const categorySlugs = new Set(categories.map((c) => c.slug));

const staticPages = [
  "qui-sommes-nous", "contact", "faq", "services", "offres-emploi",
  "suivre-commande", "liste-souhaits", "cgv", "mentions-legales",
  "donnees-personnelles", "livraison", "promotions", "marques", "retours", "connexion", "blog",
];

const catHrefs = [...nav.matchAll(/href: '\/categorie\/([^']+)'/g)].map((m) => m[1]);
const blogSlugs = [...nav.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);

const hpMatch = nav.match(/topRated:[\s\S]*?newArrivals:[\s\S]*?\],/);
const hpSlugs = hpMatch ? [...hpMatch[0].matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]) : [];

console.log("=== Missing category links ===");
[...new Set(catHrefs)].filter((s) => !categorySlugs.has(s)).forEach((s) => console.log(" -", s));

console.log("\n=== Missing homepage product slugs ===");
hpSlugs.filter((s) => !productSlugs.has(s)).forEach((s) => console.log(" -", s));

console.log("\n=== Static pages defined ===", staticPages.length);
console.log("=== Dedicated routes: /panier, /produits, /recherche ===");
