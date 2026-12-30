import type { APIRoute } from "astro";
import { projects } from "../data/work";

export const GET: APIRoute = ({ site }) => {
  const paths = ["/", "/resume", ...projects.map((p) => `/work/${p.slug}`)];
  const urls = paths.map((path) => `<url><loc>${new URL(path, site)}</loc></url>`).join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
