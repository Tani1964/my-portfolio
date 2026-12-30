// Regenerates the résumé PDF and the images made from this site's own pages and styles.
// Run "npm run assets" after changing the résumé. Needs Google Chrome; set CHROME if it is elsewhere.
import { execFile } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { preview } from "astro";

const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const work = mkdtempSync(join(tmpdir(), "portfolio-"));
// Not execFileSync: that would stop this process, and with it the preview server Chrome needs.
const run = (...args) =>
  promisify(execFile)(
    chrome,
    ["--headless", "--disable-gpu", "--hide-scrollbars", `--user-data-dir=${work}/chrome`, ...args],
    { timeout: 30_000 },
  );

const font = readFileSync("src/assets/schibsted-grotesk-latin-wght-normal.woff2", "base64");
const image = async (name, width, height, body) => {
  const file = join(work, `${name}.html`);
  writeFileSync(
    file,
    `<!doctype html><meta charset="utf-8"><style>
      @font-face { font-family: S; src: url(data:font/woff2;base64,${font}); font-weight: 400 900 }
      * { box-sizing: border-box; margin: 0 }
      body { width: ${width}px; height: ${height}px; background: #fbfcfa; color: #17201c; font-family: S }
    </style>${body}`,
  );
  await run(
    `--screenshot=public/${name}.png`,
    `--window-size=${width},${height}`,
    pathToFileURL(file).href,
  );
};

await image(
  "social",
  1200,
  630,
  `<div style="display:flex;flex-direction:column;height:630px;padding:72px 80px">
    <p style="font-size:34px;font-weight:600">Tani Ifegbesan, software engineer</p>
    <p style="margin-top:auto;max-width:960px;font-size:62px;font-weight:500;line-height:1.18;letter-spacing:-.02em">
      I build systems where every naira and every seat has to add up.</p>
    <div style="margin-top:56px;border-top:10px double #17201c"></div></div>`,
);
const mark = readFileSync("public/favicon.svg", "utf8").replace(/<style>.*<\/style>/, "");
await image(
  "apple-touch-icon",
  180,
  180,
  `<div style="padding:34px;color:#0a6a48">${mark.replace("<path", '<path fill="#0a6a48"')}</div>`,
);

const server = await preview({ root: "." });
try {
  await run(
    "--no-pdf-header-footer",
    "--print-to-pdf=public/tani-ifegbesan-resume.pdf",
    `http://localhost:${server.port}/resume`,
  );
} finally {
  await server.stop();
}
console.log("Updated the résumé PDF, social image and touch icon.");
