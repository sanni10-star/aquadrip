import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "..", "src", "data");
const BASE = "https://sani-expert.ma/wp-json/wc/store";

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed ${url}: ${res.status}`);
  return res.json();
}

function simplifyProduct(p) {
  const images = (p.images || []).map((img) => img.src || img.thumbnail);
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    sku: p.sku || "",
    shortDescription: (p.short_description || "").replace(/<[^>]+>/g, "").trim(),
    description: p.description || "",
    image: images[0] || "",
    images,
    categories: (p.categories || []).map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
    })),
    brands: (p.brands || []).map((b) => ({
      id: b.id,
      name: b.name,
      slug: b.slug,
    })),
    isNew: Boolean(p.is_new || p.isNew),
    onSale: Boolean(p.on_sale),
    rating: parseFloat(p.average_rating || "0"),
    reviewCount: p.review_count || 0,
    type: p.type || "simple",
  };
}

function simplifyBrand(b) {
  return {
    id: b.id,
    name: b.name,
    slug: b.slug,
    image: b.image?.src || b.image?.thumbnail || "",
    count: b.count || 0,
    permalink: b.permalink || "",
  };
}

async function fetchBrands() {
  const list = await fetchJson(`${BASE}/products/brands?per_page=100`);
  return (Array.isArray(list) ? list : [])
    .filter((b) => (b.count || 0) > 0)
    .map(simplifyBrand);
}

function simplifyCategory(c) {
  return {
    id: c.id,
    name: c.name,
    slug: c.slug,
    parent: c.parent || 0,
    image: c.image?.src || "",
    count: c.count || 0,
  };
}

async function fetchAllProducts() {
  const all = [];
  let page = 1;
  while (true) {
    const url = `${BASE}/products?per_page=100&page=${page}`;
    console.log(`Fetching products page ${page}...`);
    const batch = await fetchJson(url);
    if (!batch.length) break;
    all.push(...batch.map(simplifyProduct));
    if (batch.length < 100) break;
    page++;
    await new Promise((r) => setTimeout(r, 300));
  }
  return all;
}

async function fetchCategories() {
  return fetchJson(`${BASE}/products/categories?per_page=100`);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const [products, categoriesRaw, brands] = await Promise.all([
    fetchAllProducts(),
    fetchCategories(),
    fetchBrands(),
  ]);

  const categories = categoriesRaw.map(simplifyCategory);

  fs.writeFileSync(
    path.join(OUT_DIR, "products.json"),
    JSON.stringify(products, null, 0)
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "categories.json"),
    JSON.stringify(categories, null, 2)
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "brands.json"),
    JSON.stringify(brands, null, 2)
  );

  console.log(`Saved ${products.length} products, ${categories.length} categories and ${brands.length} brands.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
