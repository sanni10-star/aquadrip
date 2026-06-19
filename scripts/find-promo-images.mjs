const html = await fetch("https://sani-expert.ma/").then((r) => r.text());

const allImgs = [...html.matchAll(/https:\/\/sani-expert\.ma\/wp-content\/uploads\/[^"'\s<>]+/g)].map((m) => m[0]);
const unique = [...new Set(allImgs)];

console.log("Total unique images:", unique.length);
unique
  .filter((u) =>
    /meuble|Artboard|banner|pack|chauff|robinet|climat|induction|robot|receveur|plancher|thermostat|tuyau|mitigeur|velis|suspendu/i.test(
      u
    )
  )
  .forEach((u) => console.log(u));

const blogSection = html.indexOf("Inspiration, conseils");
if (blogSection > -1) {
  const chunk = html.slice(blogSection, blogSection + 30000);
  const blogImgs = [...chunk.matchAll(/src="([^"]*uploads\/2026\/05[^"]*)"/g)].map((m) => m[1]);
  console.log("\nAll blog images:");
  [...new Set(blogImgs)].forEach((u) => console.log(u));
}
