import fs from "fs";
import path from "path";
import sharp from "sharp";

const promoDir = "public/images/promo";
const blogDir = "public/images/blog";
fs.mkdirSync(promoDir, { recursive: true });
fs.mkdirSync(blogDir, { recursive: true });

const promoFiles = [
  ["pack-renovation.webp", "https://sani-expert.ma/wp-content/uploads/2025/11/Pack-Renovation-Salle-de-Bain-1.webp"],
  ["chauffage.webp", "https://sani-expert.ma/wp-content/uploads/2025/11/Chauffage-Economie-dEnergie-1.webp"],
  ["robinetterie-design.webp", "https://sani-expert.ma/wp-content/uploads/2025/11/Robinetterie-Design-1.webp"],
];

const blogFiles = [
  ["climatiseur-gainable.jpg", "https://sani-expert.ma/wp-content/uploads/2026/05/michael-alake-C1w9tlkG-Rs-unsplash-scaled-e1778754210798-1024x853.jpg"],
  ["plaque-induction.jpg", "https://sani-expert.ma/wp-content/uploads/2026/05/close-up-woman-boiling-rigatoni-pasta-electric-stove-scaled-e1778753612498-1024x853.jpg"],
  ["robot-piscine.jpg", "https://sani-expert.ma/wp-content/uploads/2026/05/nursyazana-izzati-ramzi-y_36fBsC7GI-unsplash-scaled-e1778691198522-1024x853.jpg"],
  ["receveur-douche.jpg", "https://sani-expert.ma/wp-content/uploads/2026/05/mk-s-8b20E4GsiAs-unsplash-scaled-e1778688690195-1024x927.jpg"],
  ["robinet-mural.jpg", "https://sani-expert.ma/wp-content/uploads/2026/05/kitchen-counter-with-vegetables-sink-background-scaled-e1778686988527-1024x927.jpg"],
  ["plancher-chauffant.jpg", "https://sani-expert.ma/wp-content/uploads/2026/05/woman-home-using-laptop-scaled-e1778687711875-1024x927.jpg"],
  ["tuyau-arrosage.jpg", "https://sani-expert.ma/wp-content/uploads/2026/05/dylan-zeng-PuUFLUX5Rzo-unsplash-scaled-e1778683593252-1024x927.jpg"],
  ["thermostat-connecte.jpg", "https://sani-expert.ma/wp-content/uploads/2026/05/puscas-adryan-hCjlquFYmyk-unsplash-e1778670584657-1024x927.jpg"],
];

async function download(name, url, dir) {
  const res = await fetch(url, {
    headers: {
      Referer: "https://sani-expert.ma/",
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Accept: "image/png,image/jpeg,image/*,*/*",
    },
  });
  const buf = Buffer.from(await res.arrayBuffer());
  const ct = res.headers.get("content-type") || "";
  const isHtml = buf.slice(0, 15).toString().includes("<!DOCTYPE") || ct.includes("text/html");
  if (isHtml) {
    console.log("FAIL", name, "returned HTML");
    return false;
  }
  fs.writeFileSync(path.join(dir, name), buf);
  console.log("OK", name, (buf.length / 1024).toFixed(0) + "KB", ct);
  return true;
}

for (const [name, url] of promoFiles) {
  await download(name, url, promoDir);
}

/** Recadre le haut des bannières promo (produit visible, sans marge vide en bas). */
async function cropPromoBanner(sourceName, cropName, cropHeight) {
  const sourcePath = path.join(promoDir, sourceName);
  const cropPath = path.join(promoDir, cropName);
  if (!fs.existsSync(sourcePath)) return;
  const meta = await sharp(sourcePath).metadata();
  const height = Math.min(cropHeight, meta.height || cropHeight);
  await sharp(sourcePath)
    .extract({ left: 0, top: 0, width: meta.width || 1080, height })
    .webp({ quality: 92 })
    .toFile(cropPath);
  console.log("CROP", cropName, height + "px");
}

await cropPromoBanner("pack-renovation.webp", "pack-renovation-crop.webp", 540);
await cropPromoBanner("chauffage.webp", "chauffage-crop.webp", 480);
await cropPromoBanner("robinetterie-design.webp", "robinetterie-design-crop.webp", 540);

for (const [name, url] of blogFiles) {
  await download(name, url, blogDir);
}

console.log("Done");
