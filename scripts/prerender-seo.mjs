import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const dist = path.resolve("dist");
const template = await readFile(path.join(dist, "index.html"), "utf8");
const siteUrl = "https://masembe.vercel.app";
const routes = [
  ["/", "Masembe Group | Property, Automotive and Community Initiatives in Uganda", "Masembe Group brings together Masembe Real Estate, GRID MOTORS and wider community initiatives in Uganda.", "/assets/new_re/MASEMBE-RE_logo.jpg"],
  ["/property", "Masembe Real Estate | Property Development in Kampala, Uganda", "Explore Masembe Real Estate's residential, commercial and urban development approach in Kampala, Uganda.", "/assets/new_re/IMG-20260408-WA0024.jpg"],
  ["/property/projects", "Property Projects | Masembe Real Estate", "Explore property projects and development opportunities from Masembe Real Estate in Uganda."],
  ["/property/ongoing", "Ongoing Developments | Masembe Real Estate", "View ongoing development work and construction updates from Masembe Real Estate."],
  ["/property/commercial", "Commercial Developments | Masembe Real Estate", "Explore commercial development concepts and opportunities from Masembe Real Estate."],
  ["/property/future", "Future Concepts | Masembe Real Estate", "Explore future residential and commercial development concepts from Masembe Real Estate."],
  ["/property/luxury", "Residential Property | Masembe Real Estate", "Explore residential property and apartment concepts from Masembe Real Estate."],
  ["/cars", "GRID MOTORS | Vehicle Sourcing, Inventory and Importation in Uganda", "Discover GRID MOTORS, the automotive division of Masembe Group, for vehicle sourcing, importing and delivery.", "/assets/Rolls-Royce Cullinan Black Badge/main.jpg"],
  ["/cars/showroom", "Vehicle Showroom | GRID MOTORS Uganda", "Explore selected vehicles in the GRID MOTORS showroom."],
  ["/cars/inventory", "Vehicle Inventory | GRID MOTORS Uganda", "Browse the current vehicle inventory from GRID MOTORS. Availability and specifications are subject to confirmation."],
  ["/cars/import", "Vehicle Import and Sourcing | GRID MOTORS Uganda", "Learn about vehicle sourcing, importing and delivery with GRID MOTORS in Uganda."],
  ["/cars/workshop", "Workshop | GRID MOTORS Uganda", "Discover automotive workshop services and enquiry options from GRID MOTORS."],
  ["/initiatives", "Our Initiatives | Masembe Group", "Discover the wider initiatives of Masembe Group, including the community-oriented ambitions of Masembe Foundation."],
  ["/initiatives/masembe-foundation", "Masembe Foundation | Community and Inclusion in Uganda", "Learn about Masembe Foundation and its stated focus on vulnerable children, orphans and children with disabilities.", "/assets/new_re/MASEMBE-RE_logo.jpg"],
  ["/about", "About Masembe Group of Companies | Uganda", "Learn about Masembe Group, its property and automotive divisions, and its wider community initiatives."],
  ["/contact", "Contact Masembe Group | Kampala, Uganda", "Contact Masembe Group, Masembe Real Estate or GRID MOTORS in Kampala, Uganda."]
];

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

const [carSource, propertySource] = await Promise.all([
  readFile(path.resolve("src/data/cars.ts"), "utf8"),
  readFile(path.resolve("src/data/properties.ts"), "utf8"),
]);
const propertyRecords = [...propertySource.matchAll(/\{\s*id:\s*['"]([^'"]+)['"],\s*name:\s*['"]([^'"]+)['"],\s*location:\s*['"]([^'"]+)['"]/g)];
const carRecords = [...carSource.matchAll(/\{\s*id:\s*['"]([^'"]+)['"],\s*make:\s*['"]([^'"]+)['"],\s*model:\s*['"]([^'"]+)['"],\s*year:\s*(\d+)/g)];

for (const [, id, name, location] of propertyRecords) {
  routes.push(["/property/detail/" + id, name + " | Masembe Real Estate", "Review " + name + " in " + location + " with Masembe Real Estate. Confirm current availability, specifications, project stage and decision-critical details with the team.", "/assets/new_re/IMG-20260408-WA0024.jpg"]);
}
for (const [, id, make, model, year] of carRecords) {
  const vehicleName = year + " " + make + " " + model;
  routes.push(["/cars/inventory/" + id, vehicleName + " | GRID MOTORS", "Review the " + vehicleName + " listing from GRID MOTORS. Confirm current availability, condition, exact specification and terms with the team.", "/assets/Rolls-Royce Cullinan Black Badge/main.jpg"]);
}


const knowledgeManifest = JSON.parse(await readFile(path.resolve("public/knowledge/manifest.json"), "utf8"));
for (const entry of knowledgeManifest) {
  routes.push([entry.path, entry.title + " | Masembe Knowledge Hub", "Read " + entry.title + " in the Masembe Group Knowledge Hub."]);
}

for (const [route, title, description, image = "/assets/new_re/MASEMBE-RE_logo.jpg"] of routes) {
  // Knowledge Hub pages are authored as standalone public HTML; do not overwrite them with the React shell.
  if (route.startsWith("/knowledge/")) continue;
  const canonical = `${siteUrl}${route === "/" ? "/" : route}`;
  const imageUrl = siteUrl + (image.startsWith("/") ? "" : "/") + encodeURI(image);
  const page = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeHtml(description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeHtml(title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeHtml(description)}" />`)
    .replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${imageUrl}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${escapeHtml(title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${escapeHtml(description)}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${imageUrl}" />`);
  const output = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.slice(1), "index.html");
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, page);
}
const sitemapXml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + routes.map(([route]) => "  <url><loc>" + siteUrl + route + "</loc></url>").join("\n") + "\n</urlset>\n";
await writeFile(path.join(dist, "sitemap.xml"), sitemapXml);
console.log(`Generated static SEO entry points and sitemap entries for ${routes.length} routes.`);
