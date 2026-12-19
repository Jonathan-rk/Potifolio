#!/usr/bin/env node
/**
 * Prints the /curriculo route to public/curriculo.pdf with headless Chromium.
 *
 * Usage: npm run resume:pdf
 * Requires a built site (it runs `vite build` first) and a Chromium/Chrome binary:
 * set CHROME_PATH, or it falls back to Playwright's cache and common system paths.
 */
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readdirSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const OUTPUT = join(ROOT, "public", "curriculo.pdf");
const PORT = 4179;
const URL = `http://localhost:${PORT}/curriculo`;

function findChrome() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const cache = join(homedir(), ".cache", "ms-playwright");
  if (existsSync(cache)) {
    const dirs = readdirSync(cache).filter((d) => d.startsWith("chromium-")).sort().reverse();
    for (const d of dirs) {
      for (const sub of ["chrome-linux64/chrome", "chrome-linux/chrome", "chrome-mac/Chromium.app/Contents/MacOS/Chromium"]) {
        const p = join(cache, d, sub);
        if (existsSync(p)) return p;
      }
    }
  }
  for (const p of ["/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"]) {
    if (existsSync(p)) return p;
  }
  throw new Error("Chromium not found. Set CHROME_PATH to a Chrome/Chromium binary.");
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      /* server not up yet */
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Preview server did not start at ${url}`);
}

function run(cmd, args) {
  const result = spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit" });
  if (result.status !== 0) throw new Error(`${cmd} ${args.join(" ")} failed (exit ${result.status})`);
}

async function main() {
  const chrome = findChrome();
  run("npx", ["vite", "build"]);

  const server = spawn("npx", ["vite", "preview", "--port", String(PORT), "--strictPort"], { cwd: ROOT, stdio: "ignore" });
  try {
    await waitForServer(URL);
    run(chrome, [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      "--virtual-time-budget=4000",
      `--print-to-pdf=${OUTPUT}`,
      URL,
    ]);
  } finally {
    server.kill();
  }

  if (!existsSync(OUTPUT) || statSync(OUTPUT).size < 1000) throw new Error("PDF was not generated correctly.");
  // Copy into dist too, so a deploy made from the current build already includes it.
  run("cp", [OUTPUT, join(ROOT, "dist", "curriculo.pdf")]);
  console.log(`✔ Resume PDF written to ${OUTPUT} (${Math.round(statSync(OUTPUT).size / 1024)} KB)`);
}

main().catch((err) => {
  console.error(`✖ ${err.message}`);
  process.exit(1);
});
