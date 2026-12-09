// Builds the printable review-request card (A6, English + Arabic) into public/downloads/:
//   agec-review-card-a6.pdf  (vector text, for the printer)
//   agec-review-card-a6.png  (1240 × 1748 px = A6 at 300 dpi, for WhatsApp / screens)
//
// The QR encodes the short /review link with print UTM tags; /review redirects to the Google
// review form (src/app/review/route.ts), so the printed card survives a change of Google link.
// Phone comes from src/data/business.ts. Arabic copy is listed in ARABIC_REVIEW.md.
//
// Needs Playwright with Chromium (preinstalled in the build container) and network access to
// Google Fonts (Inter + Cairo, the site's fonts). Re-run only when the text, phone or link changes:
//   node scripts/generate-review-card.mjs
import QRCode from "qrcode";
import { createRequire } from "node:module";
import { readFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(root, "public/downloads");
mkdirSync(outDir, { recursive: true });

const REVIEW_URL = "https://agec.ae/review?utm_source=qr&utm_medium=print&utm_campaign=review_card";
const businessSrc = readFileSync(resolve(root, "src/data/business.ts"), "utf8");
const PHONE = businessSrc.match(/display:\s*"([^"]+)"/)[1];

const qrSvg = await QRCode.toString(REVIEW_URL, { type: "svg", errorCorrectionLevel: "M", margin: 2 });
const logo = `data:image/png;base64,${readFileSync(resolve(root, "public/agec-logo.png")).toString("base64")}`;

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&family=Inter:wght@400;700&display=block" rel="stylesheet">
<style>
  @page { size: 105mm 148mm; margin: 0; }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 105mm; height: 148mm; }
  body { font-family: Inter, sans-serif; color: #1A1A1A; background: #fff; }
  .card { width: 105mm; height: 148mm; padding: 7mm 8mm 6mm; display: flex; flex-direction: column; align-items: center; text-align: center; border-top: 3mm solid #FF6B1A; }
  .logo { height: 18mm; }
  .en h1 { font-size: 15pt; font-weight: 700; margin-top: 4mm; }
  .en p { font-size: 9.5pt; margin-top: 1.2mm; color: #374151; }
  .qr { width: 46mm; height: 46mm; margin: 3.5mm 0 2.5mm; }
  .qr svg { width: 100%; height: 100%; }
  .ar { direction: rtl; font-family: Cairo, sans-serif; }
  .ar h2 { font-size: 14pt; font-weight: 700; line-height: 1.35; }
  .ar p { font-size: 10pt; color: #374151; line-height: 1.5; }
  .thanks { margin-top: auto; font-size: 9pt; color: #374151; }
  .thanks .ar { font-size: 9.5pt; }
  .contact { margin-top: 2mm; padding-top: 2mm; border-top: 0.3mm solid #E5E7EB; width: 100%; font-size: 10pt; font-weight: 700; }
  .contact span { color: #FF6B1A; }
</style></head><body><div class="card">
  <img class="logo" src="${logo}" alt="AGEC">
  <div class="en"><h1>Happy with our work?</h1><p>Scan the code to leave us a Google review.</p></div>
  <div class="qr">${qrSvg}</div>
  <div class="ar"><h2>هل أنت راضٍ عن عملنا؟</h2><p>امسح الرمز واترك تقييماً على Google.</p></div>
  <div class="thanks"><p>Thank you for choosing AGEC.</p><p class="ar">شكراً لاختيارك AGEC.</p></div>
  <div class="contact"><bdi dir="ltr">${PHONE}</bdi> <span>·</span> agec.ae</div>
</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 397, height: 560 }, deviceScaleFactor: 1240 / 397 });
await page.setContent(html, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: resolve(outDir, "agec-review-card-a6.pdf"), width: "105mm", height: "148mm", printBackground: true });
await page.locator(".card").screenshot({ path: resolve(outDir, "agec-review-card-a6.png") });
await browser.close();
console.log("wrote", outDir, "→ QR:", REVIEW_URL);
