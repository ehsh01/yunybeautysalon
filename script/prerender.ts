/**
 * Post-build prerender: serves docs/ locally, renders every EN/ES route in headless
 * Chromium and writes static HTML to docs/<route>/index.html so search engines and
 * AI crawlers get real content, titles, canonicals and structured data.
 * docs/404.html becomes the plain SPA shell, so unknown paths still render the app's 404 page.
 */
import http from "http";
import { readFile, writeFile, mkdir, stat } from "fs/promises";
import path from "path";

const DOCS = path.resolve(import.meta.dirname, "..", "docs");
const SQUARE_URL =
  "https://book.squareup.com/appointments/qdhoqrnshqclrg/location/LDS7Z0YYKSKAZ/services";

export const ROUTES = [
  "/", "/about", "/services", "/services/cutting", "/services/color", "/services/treatments", "/book",
  "/es", "/es/about", "/es/services", "/es/services/cutting", "/es/services/color", "/es/services/treatments", "/es/book",
];

const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml",
  ".txt": "text/plain", ".xml": "application/xml", ".ico": "image/x-icon",
};

function serve(shell: string) {
  return http.createServer(async (req, res) => {
    const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
    const file = path.join(DOCS, urlPath);
    try {
      if (file.startsWith(DOCS) && path.extname(file) && (await stat(file)).isFile()) {
        res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
        res.end(await readFile(file));
        return;
      }
    } catch {}
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(shell);
  });
}

export async function prerender() {
  const { chromium } = await import("playwright");
  const shell = await readFile(path.join(DOCS, "index.html"), "utf-8");
  const server = serve(shell);
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", () => r()));
  const port = (server.address() as any).port;
  const browser = await chromium.launch();
  const out: Record<string, string> = {};
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    // Don't load third-party booking/analytics during the snapshot.
    await ctx.route(/squareup\.com|squarecdn\.com/, (r) => r.abort());
    for (const route of ROUTES) {
      const page = await ctx.newPage();
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(`http://127.0.0.1:${port}${route}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(1200);
      const html = await page.evaluate((squareUrl) => {
        // Reveal framer-motion elements that start hidden (opacity:0 / transforms).
        document.querySelectorAll<HTMLElement>("#root [style]").forEach((el) => {
          el.style.removeProperty("opacity");
          el.style.removeProperty("transform");
          if (!el.getAttribute("style")) el.removeAttribute("style");
        });
        // Replace the Square iframe with a plain link in the static snapshot (the app re-renders it on load).
        document.querySelectorAll("iframe").forEach((f) => {
          const a = document.createElement("a");
          a.href = squareUrl;
          a.textContent = "Book online with Square";
          f.replaceWith(a);
        });
        return "<!DOCTYPE html>\n" + document.documentElement.outerHTML;
      }, SQUARE_URL);
      if (errors.length) throw new Error(`prerender ${route}: ${errors.join("; ")}`);
      if (!/<h1[\s>]/.test(html)) throw new Error(`prerender ${route}: no <h1> rendered`);
      out[route] = html;
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
  await writeFile(path.join(DOCS, "404.html"), shell);
  for (const [route, html] of Object.entries(out)) {
    const dir = route === "/" ? DOCS : path.join(DOCS, route);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.html"), html);
    console.log(`  prerendered ${route}`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  prerender().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
