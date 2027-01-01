#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const GRAPHQL_ENDPOINT = "https://skins.webamp.org/graphql";
const CATALOG_PATH = path.resolve("data/skins.json");
const STATE_PATH = path.resolve("data/sync-state.json");

function parseArgs(argv) {
  const opts = {
    batch: 50,
    delay: 3000,
    max: 1000,
    sort: "MUSEUM",
    reset: false,
    dryRun: false,
  };

  for (const arg of argv) {
    if (arg === "--reset") opts.reset = true;
    else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg.startsWith("--batch=")) opts.batch = Math.max(1, Math.min(100, Number(arg.slice(8)) || 50));
    else if (arg.startsWith("--delay=")) opts.delay = Math.max(500, Number(arg.slice(8)) || 3000);
    else if (arg.startsWith("--max=")) opts.max = Math.max(1, Number(arg.slice(6)) || 1000);
    else if (arg.startsWith("--sort=")) opts.sort = arg.slice(7).toUpperCase() || "MUSEUM";
  }

  return opts;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isAllowedHost(host, catalog) {
  const lower = String(host || "").toLowerCase();
  if (!lower) return false;
  if (catalog.allowedHosts.includes(lower)) return true;
  return catalog.allowedHostSuffixes.some(
    (suffix) => lower.endsWith(suffix) && lower.length > suffix.length
  );
}

function extractMd5FromUrl(urlStr) {
  const match = String(urlStr || "").match(/([a-f0-9]{32})/i);
  return match ? match[1].toLowerCase() : "";
}

function humanizeSkinName(fileName, md5) {
  const base = String(fileName || "")
    .replace(/\.(wsz|w2p-skin)$/i, "")
    .replace(/[_\-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (base) return base;
  return `Winamp Skin ${md5.slice(0, 8)}`;
}

function sanitizeFileName(rawName, md5) {
  let name = String(rawName || "").trim().replace(/[\\/:*?"<>|]/g, "_").replace(/\.\.+/g, ".");
  if (!name) name = `${md5.slice(0, 8)}.wsz`;
  if (!/\.wsz$/i.test(name)) name = `${name}.wsz`;
  return name;
}

function loadJson(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function saveJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
}

function toCatalogEntry(node, today) {
  const md5 = String(node.md5 || "").toLowerCase();
  const downloadUrl = String(node.download_url || "").trim();
  const previewImage = String(node.screenshot_url || "").trim();
  const sourcePage = String(node.museum_url || "").trim();
  const fileName = sanitizeFileName(node.filename, md5);
  const name = humanizeSkinName(fileName, md5);

  return {
    id: `wsz-${md5.slice(0, 12)}`,
    name,
    fileName,
    format: "wsz",
    category: "classic",
    featured: false,
    author: "Webamp Skin Museum",
    version: "1.0",
    downloadUrl,
    previewImage,
    sourcePage,
    tags: ["classic", "webamp"],
    palette: ["#161922", "#2e3648", "#58a6ff", "#4be3b5", "#f0f4fa"],
    addedAt: today,
  };
}

async function fetchBatch(first, offset, sort) {
  const query = `{ skins(first: ${first}, offset: ${offset}, sort: ${sort}) { count nodes { md5 filename download_url screenshot_url museum_url nsfw } } }`;
  let attempt = 0;

  while (attempt < 4) {
    attempt += 1;
    try {
      const res = await fetch(GRAPHQL_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "win2pod-themes-catalog/1.0",
        },
        body: JSON.stringify({ query }),
      });

      if (res.status === 429 || res.status >= 500) {
        const waitMs = 10000 * Math.pow(2, attempt - 1);
        console.warn(`HTTP ${res.status} at offset=${offset}; retrying in ${waitMs / 1000}s (attempt ${attempt}/4)...`);
        await sleep(waitMs);
        continue;
      }

      if (!res.ok) {
        throw new Error(`GraphQL HTTP ${res.status}`);
      }

      const payload = await res.json();
      if (payload.errors?.length) {
        throw new Error(`GraphQL error: ${payload.errors.map((e) => e.message).join("; ")}`);
      }
      return payload.data.skins;
    } catch (err) {
      if (attempt >= 4) throw err;
      const waitMs = 5000 * Math.pow(2, attempt - 1);
      console.warn(`Request failed at offset=${offset}: ${err.message}; retrying in ${waitMs / 1000}s...`);
      await sleep(waitMs);
    }
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const catalog = loadJson(CATALOG_PATH, null);
  if (!catalog || !Array.isArray(catalog.skins)) {
    throw new Error("data/skins.json is missing or invalid.");
  }

  const prevState = opts.reset
    ? { offset: 0, sort: opts.sort, totalAvailable: 0, lastRunAt: null }
    : loadJson(STATE_PATH, { offset: 0, sort: opts.sort, totalAvailable: 0, lastRunAt: null });

  let offset = Number(prevState.offset) || 0;
  let totalAvailable = Number(prevState.totalAvailable) || 0;

  const existingMd5s = new Set();
  const existingIds = new Set();
  for (const s of catalog.skins) {
    existingIds.add(s.id);
    const md5 = extractMd5FromUrl(s.downloadUrl);
    if (md5) existingMd5s.add(md5);
  }

  const today = new Date().toISOString().slice(0, 10);
  const initialCount = catalog.skins.length;
  let added = 0;
  let skipped = 0;
  let batchesRun = 0;

  console.log(
    `Starting sync: current=${initialCount}, target=${opts.max}, batch=${opts.batch}, delay=${opts.delay}ms, offset=${offset}, sort=${opts.sort}`
  );

  while (catalog.skins.length < opts.max) {
    const remaining = opts.max - catalog.skins.length;
    const take = Math.min(opts.batch, Math.max(opts.batch, remaining));
    const page = await fetchBatch(take, offset, opts.sort);
    batchesRun += 1;

    if (!page || !Array.isArray(page.nodes) || page.nodes.length === 0) {
      console.log("No more nodes returned by API. Stopping.");
      break;
    }

    totalAvailable = Number(page.count) || totalAvailable;

    for (const node of page.nodes) {
      if (catalog.skins.length >= opts.max) break;
      const md5 = String(node.md5 || "").toLowerCase();
      if (!md5 || node.nsfw) {
        skipped += 1;
        continue;
      }
      if (existingMd5s.has(md5)) {
        skipped += 1;
        continue;
      }

      const downloadUrl = String(node.download_url || "").trim();
      const previewUrl = String(node.screenshot_url || "").trim();
      if (!downloadUrl.startsWith("https://") || !/\.wsz$/i.test(downloadUrl)) {
        skipped += 1;
        continue;
      }

      try {
        const dHost = new URL(downloadUrl).hostname;
        if (!isAllowedHost(dHost, catalog)) {
          skipped += 1;
          continue;
        }
        if (previewUrl) {
          const pUrl = new URL(previewUrl);
          if (pUrl.protocol !== "https:" || !isAllowedHost(pUrl.hostname, catalog)) {
            node.screenshot_url = "";
          }
        }
      } catch {
        skipped += 1;
        continue;
      }

      const entry = toCatalogEntry(node, today);
      if (existingIds.has(entry.id)) {
        entry.id = `wsz-${md5}`;
      }

      existingMd5s.add(md5);
      existingIds.add(entry.id);
      catalog.skins.push(entry);
      added += 1;
    }

    offset += page.nodes.length;
    console.log(
      `Batch ${batchesRun}: fetched=${page.nodes.length}, added=${added}, skipped=${skipped}, total=${catalog.skins.length}/${opts.max}, nextOffset=${offset}`
    );

    if (!opts.dryRun) {
      catalog.updatedAt = today;
      saveJson(CATALOG_PATH, catalog);
      saveJson(STATE_PATH, {
        offset,
        sort: opts.sort,
        totalAvailable,
        totalInCatalog: catalog.skins.length,
        lastRunAt: new Date().toISOString(),
      });
    }

    if (catalog.skins.length >= opts.max) break;
    if (page.nodes.length < take) break;

    const jitter = Math.floor(Math.random() * 500);
    await sleep(opts.delay + jitter);
  }

  console.log(
    `Done. Batches=${batchesRun}, added=${added}, skipped=${skipped}, finalTotal=${catalog.skins.length}, apiTotal=${totalAvailable}`
  );
}

main().catch((err) => {
  console.error("Sync failed:", err);
  process.exit(1);
});
