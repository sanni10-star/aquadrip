const html = await fetch("https://sani-expert.ma/").then((r) => r.text());
for (const id of ["329", "315"]) {
  const idx = html.indexOf(`#slide-${id}`);
  console.log(html.slice(idx, idx + 1500), "\n---\n");
}
