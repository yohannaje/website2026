// Posts pins from scripts/pinterest-pins.json to a Pinterest board.
//
// Usage:
//   node --env-file=.env scripts/pinterest-post.mjs --dry-run   # preview, no API calls that write
//   node --env-file=.env scripts/pinterest-post.mjs             # actually create the pins
//
// Requires .env with:
//   PINTEREST_ACCESS_TOKEN=...
//
// Re-running is safe: pins already recorded in scripts/.pinterest-posted.json are skipped.

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PINS_FILE = path.join(__dirname, "pinterest-pins.json");
const POSTED_FILE = path.join(__dirname, ".pinterest-posted.json");

const BOARD_NAME = "YHNN - Art";
const DESTINATION_LINK = "https://y-h-n-n.com";
const API_BASE = "https://api.pinterest.com/v5";

const dryRun = process.argv.includes("--dry-run");

const token = process.env.PINTEREST_ACCESS_TOKEN;
if (!token) {
  console.error("Missing PINTEREST_ACCESS_TOKEN. Run with: node --env-file=.env scripts/pinterest-post.mjs");
  process.exit(1);
}

async function pinterestFetch(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`Pinterest API ${endpoint} failed (${res.status}): ${JSON.stringify(body)}`);
  }
  return body;
}

async function findOrCreateBoard(name) {
  let bookmark;
  do {
    const query = new URLSearchParams({ page_size: "25" });
    if (bookmark) query.set("bookmark", bookmark);
    const page = await pinterestFetch(`/boards?${query}`);
    const match = (page.items ?? []).find((b) => b.name === name);
    if (match) return match.id;
    bookmark = page.bookmark;
  } while (bookmark);

  console.log(`Board "${name}" not found — creating it.`);
  if (dryRun) return "DRY_RUN_BOARD_ID";
  const board = await pinterestFetch("/boards", {
    method: "POST",
    body: JSON.stringify({ name, description: "Illustration artwork by YHNN." }),
  });
  return board.id;
}

async function loadJson(file, fallback) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return fallback;
    throw err;
  }
}

async function main() {
  const pins = await loadJson(PINS_FILE, []);
  const posted = await loadJson(POSTED_FILE, {});

  const pending = pins.filter((p) => !posted[p.image]);
  if (pending.length === 0) {
    console.log("Nothing to post — every pin in pinterest-pins.json has already been posted.");
    return;
  }

  console.log(`${pending.length} pin(s) to post${dryRun ? " (dry run)" : ""}:`);
  pending.forEach((p) => console.log(`  - ${p.title}`));

  const boardId = await findOrCreateBoard(BOARD_NAME);

  for (const pin of pending) {
    if (dryRun) {
      console.log(`[dry-run] Would create pin: "${pin.title}"`);
      continue;
    }
    try {
      const description = pin.hashtags?.length
        ? `${pin.description} ${pin.hashtags.join(" ")}`
        : pin.description;
      const created = await pinterestFetch("/pins", {
        method: "POST",
        body: JSON.stringify({
          board_id: boardId,
          title: pin.title,
          description,
          alt_text: pin.altText,
          link: DESTINATION_LINK,
          media_source: {
            source_type: "image_url",
            url: pin.image,
          },
        }),
      });
      console.log(`Created pin ${created.id}: "${pin.title}"`);
      posted[pin.image] = { pinId: created.id, postedAt: new Date().toISOString() };
      await writeFile(POSTED_FILE, JSON.stringify(posted, null, 2));
    } catch (err) {
      console.error(`Failed to post "${pin.title}": ${err.message}`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
