// Run after every build: fails on broken internal links, missing alt text or missing metadata.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const pages = readdirSync(dist, { recursive: true }).filter((file) => file.endsWith(".html"));
const html = new Map(pages.map((page) => [page, readFileSync(join(dist, page), "utf8")]));
const problems = [];

const resolve = (path) => {
  const file = path === "/" ? "index" : path.slice(1);
  return [`${file}.html`, file].find((candidate) => existsSync(join(dist, candidate)));
};

for (const [page, source] of html) {
  const report = (problem) => problems.push(`${page}: ${problem}`);

  for (const [, url] of source.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!url.startsWith("/") && !url.startsWith("#")) continue;
    const [path, id] = url.split("#");
    const target = path ? resolve(path) : page;
    if (!target) report(`broken link ${url}`);
    else if (id && !html.get(target)?.includes(`id="${id}"`)) report(`no such section ${url}`);
  }

  for (const [image] of source.matchAll(/<img[^>]*>/g)) {
    if (!/alt="[^"]+"/.test(image)) report("image without alt text");
  }

  if (source.match(/<h1[\s>]/g)?.length !== 1) report("needs exactly one h1");
  if (!/<title>[^<]+<\/title>/.test(source)) report("no title");
  if (!/<meta name="description" content="[^"]+"/.test(source)) report("no description");
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Checked ${pages.length} pages: links, sections, images and metadata are fine.`);
