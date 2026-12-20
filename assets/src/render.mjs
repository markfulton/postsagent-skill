/*
  Draws the README images from sheet.html in headless Chrome (Node 22 or newer).

    node assets/src/render.mjs "<path to chrome>" "<file url of the agent icon folder, ending in />"

  Every block in sheet.html with a data-out attribute is saved as
  assets/<name>.png at two times scale (webp or jpg when the block has a
  data-format), on a transparent ground unless the block carries data-opaque.
*/
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const [, , chrome, icons = ""] = process.argv;
if (!chrome) throw new Error("Pass the path to Chrome as the first argument.");
const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "..");
const port = 9391;
const proc = spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(path.join(tmpdir(), "pa-render-"))}`, "--no-first-run", "--hide-scrollbars", "--allow-file-access-from-files", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    try {
      target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
    } catch {}
    if (!target) await sleep(250);
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = new Map();
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) {
      pending.get(d.id)(d.result);
      pending.delete(d.id);
    }
  };
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1400, height: 2600, deviceScaleFactor: 2, mobile: false });
  await send("Page.navigate", { url: `${pathToFileURL(path.join(here, "sheet.html")).href}?icons=${encodeURIComponent(icons)}` });
  await sleep(1500);
  await ev(`(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); return 1; })()`);
  await sleep(800);
  const fonts = await ev(`[...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family + " " + f.weight).join(", ")`);
  const broken = await ev(`[...document.images].filter((i) => !i.naturalWidth).map((i) => i.src).join(" | ")`);
  console.log("fonts loaded:", fonts || "NONE");
  if (broken) console.log("images missing:", broken);

  const blocks = JSON.parse(await ev(`JSON.stringify([...document.querySelectorAll("[data-out]")].map((e) => { const b = e.getBoundingClientRect(); return { name: e.dataset.out, format: e.dataset.format || "png", opaque: "opaque" in e.dataset, x: b.left + scrollX, y: b.top + scrollY, w: b.width, h: b.height }; }))`));
  for (const b of blocks) {
    await send("Emulation.setDefaultBackgroundColorOverride", b.opaque ? {} : { color: { r: 0, g: 0, b: 0, a: 0 } });
    const w = Math.ceil(b.w), h = Math.ceil(b.h);
    const shot = await send("Page.captureScreenshot", { format: b.format, ...(b.format === "png" ? {} : { quality: 90 }), captureBeyondViewport: true, clip: { x: Math.floor(b.x), y: Math.floor(b.y), width: w, height: h, scale: 1 } });
    const file = `${b.name}.${b.format === "jpeg" ? "jpg" : b.format}`;
    writeFileSync(path.join(out, file), Buffer.from(shot.data, "base64"));
    console.log(`${file}  shown at ${w} by ${h}`);
  }
  ws.close();
} finally {
  proc.kill();
}
