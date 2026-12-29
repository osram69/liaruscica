// Genera public/press-kit/lia-ruscica-press-kit.pdf dalla pagina /press-kit.
// Richiede un build già fatto (npm run build) e Microsoft Edge installato.
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";

const PORT = 3199;
const out = path.resolve("public/press-kit/lia-ruscica-press-kit.pdf");

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], {
  stdio: ["ignore", "pipe", "inherit"],
});

async function waitReady() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://localhost:${PORT}/press-kit`);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("Il server non è partito. Hai eseguito npm run build?");
}

try {
  await waitReady();
  await mkdir(path.dirname(out), { recursive: true });
  const browser = await chromium.launch({ channel: "msedge" });
  const page = await browser.newPage();
  await page.goto(`http://localhost:${PORT}/press-kit`, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print" });
  await page.pdf({ path: out, format: "A4", printBackground: true, scale: 0.9, margin: { top: "12mm", bottom: "12mm", left: "12mm", right: "12mm" } });
  await browser.close();
  console.log("PDF creato:", out);
} finally {
  server.kill();
}
