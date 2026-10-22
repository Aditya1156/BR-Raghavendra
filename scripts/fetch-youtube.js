/**
 * Fetch latest videos from the @BYRaghavendraBJP YouTube channel.
 *
 * Usage:  node scripts/fetch-youtube.js
 *
 * No API key needed — scrapes the public /videos tab (same ytInitialData
 * blob the page itself renders from) and writes data/youtube-data.json.
 * Thumbnails are not downloaded locally: components/VideoEmbed.tsx already
 * loads them straight from https://img.youtube.com/vi/<id>/hqdefault.jpg
 * at render time using just the video ID.
 */

const fs = require("fs");
const path = require("path");
const https = require("https");

const CHANNEL_HANDLE = "BYRaghavendraBJP";
const TARGET_VIDEOS = 6;
const OUTPUT_FILE = path.join(__dirname, "..", "data", "youtube-data.json");

function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
        },
      },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          return fetchHTML(res.headers.location).then(resolve, reject);
        }
        let data = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => resolve(data));
      },
    );
    req.on("error", reject);
  });
}

function findAll(obj, key, out, depth = 0) {
  if (depth > 60 || !obj || typeof obj !== "object") return;
  if (Array.isArray(obj)) {
    obj.forEach((o) => findAll(o, key, out, depth + 1));
    return;
  }
  if (obj[key] !== undefined) out.push(obj[key]);
  Object.values(obj).forEach((v) => findAll(v, key, out, depth + 1));
}

async function main() {
  console.log(`Fetching videos for @${CHANNEL_HANDLE}...\n`);

  const html = await fetchHTML(`https://www.youtube.com/@${CHANNEL_HANDLE}/videos`);
  const match = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
  if (!match) {
    console.error("ERROR: could not find ytInitialData in the channel page HTML.");
    process.exit(1);
  }

  const data = JSON.parse(match[1]);
  const rawItems = [];
  findAll(data, "richItemRenderer", rawItems);

  const videos = rawItems
    .map((item) => item.content?.lockupViewModel)
    .filter(Boolean)
    .map((v) => ({
      id: v.contentId,
      title: v.metadata?.lockupMetadataViewModel?.title?.content || "",
      publishedText:
        (v.metadata?.lockupMetadataViewModel?.metadata?.contentMetadataViewModel?.metadataRows || [])
          .map((r) => (r.metadataParts || []).map((p) => p.text?.content).join(" "))
          .join(" | ") || "",
    }))
    .filter((v) => v.id && v.title)
    .slice(0, TARGET_VIDEOS);

  if (videos.length === 0) {
    console.error("ERROR: no videos parsed — YouTube may have changed its page structure.");
    process.exit(1);
  }

  const output = {
    fetchedAt: new Date().toISOString(),
    channel: {
      handle: CHANNEL_HANDLE,
      url: `https://www.youtube.com/@${CHANNEL_HANDLE}`,
    },
    videos,
  };

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2));
  console.log("========================================");
  console.log("  Done! Saved to data/youtube-data.json");
  console.log("  Videos fetched:", videos.length);
  videos.forEach((v) => console.log(`   - ${v.id}: ${v.title}`));
  console.log("========================================\n");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
