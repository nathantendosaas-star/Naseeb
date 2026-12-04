import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const dist = path.resolve("dist");
const template = await readFile(path.join(dist, "index.html"), "utf8");
const routes = [
  ["/", "Masembe Group | Property, Automotive and Community Initiatives in Uganda", "Masembe Group brings together Masembe Real Estate, GRID MOTORS and wider community initiatives in Uganda."],
  ["/property", "Masembe Real Estate | Property Development in Kampala, Uganda", "Explore Masembe Real Estate's residential, commercial and urban development approach in Kampala, Uganda."],
  ["/property/projects", "Property Projects | Masembe Real Estate", "Explore property projects and development opportunities from Masembe Real Estate in Uganda."],
  ["/property/ongoing", "Ongoing Developments | Masembe Real Estate", "View ongoing development work and construction updates from Masembe Real Estate."],
  ["/property/commercial", "Commercial Developments | Masembe Real Estate", "Explore commercial development concepts and opportunities from Masembe Real Estate."],
  ["/property/future", "Future Concepts | Masembe Real Estate", "Explore future residential and commercial development concepts from Masembe Real Estate."],
  ["/property/luxury", "Residential Property | Masembe Real Estate", "Explore residential property and apartment concepts from Masembe Real Estate."],
  ["/cars", "GRID MOTORS | Vehicle Sourcing, Inventory and Importation in Uganda", "Discover GRID MOTORS, the automotive division of Masembe Group, for vehicle sourcing, importing and delivery."],
  ["/cars/showroom", "Vehicle Showroom | GRID MOTORS Uganda", "Explore selected vehicles in the GRID MOTORS showroom."],
  ["/cars/inventory", "Vehicle Inventory | GRID MOTORS Uganda", "Browse the current vehicle inventory from GRID MOTORS. Availability and specifications are subject to confirmation."],
  ["/cars/import", "Vehicle Import and Sourcing | GRID MOTORS Uganda", "Learn about vehicle sourcing, importing and delivery with GRID MOTORS in Uganda."],
  ["/cars/workshop", "Workshop | GRID MOTORS Uganda", "Discover automotive workshop services and enquiry options from GRID MOTORS."],
  ["/initiatives", "Our Initiatives | Masembe Group", "Discover the wider initiatives of Masembe Group, including the community-oriented ambitions of Masembe Foundation."],
  ["/initiatives/masembe-foundation", "Masembe Foundation | Community and Inclusion in Uganda", "Learn about Masembe Foundation and its stated focus on vulnerable children, orphans and children with disabilities."],
  ["/about", "About Masembe Group of Companies | Uganda", "Learn about Masembe Group, its property and automotive divisions, and its wider community initiatives."],
  ["/contact", "Contact Masembe Group | Kampala, Uganda", "Contact Masembe Group, Masembe Real Estate or GRID MOTORS in Kampala, Uganda."]
];

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

for (const [route, title, description] of routes) {
  const canonical = `https://masembe.vercel.app${route === "/" ? "/" : route}`;
  const page = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeHtml(description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeHtml(title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeHtml(description)}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${escapeHtml(title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${escapeHtml(description)}" />`);
  const output = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.slice(1), "index.html");
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, page);
}
console.log(`Generated static SEO entry points for ${routes.length} routes.`);
