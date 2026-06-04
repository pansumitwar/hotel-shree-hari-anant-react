import { mkdirSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const siteUrl = (
  process.env.VITE_SITE_URL || "https://hotelshreeharianant.com"
).replace(/\/$/, "");

const routes = [
  { path: "", priority: "1.0", changefreq: "weekly" },
  { path: "/rooms", priority: "0.9", changefreq: "monthly" },
  { path: "/booking", priority: "0.95", changefreq: "weekly" },
  { path: "/about", priority: "0.8", changefreq: "monthly" },
  { path: "/gallery", priority: "0.75", changefreq: "monthly" },
  { path: "/nearby", priority: "0.8", changefreq: "monthly" },
  { path: "/contact", priority: "0.85", changefreq: "monthly" },
];

const lastmod = new Date().toISOString().split("T")[0];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${siteUrl}${r.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const root = join(__dirname, "..");
for (const dir of ["dist", "public"]) {
  const dirPath = join(root, dir);
  mkdirSync(dirPath, { recursive: true });
  writeFileSync(join(dirPath, "sitemap.xml"), xml, "utf-8");
  console.log(`Wrote ${dir}/sitemap.xml`);
}
