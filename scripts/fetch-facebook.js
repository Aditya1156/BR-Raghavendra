/**
 * Fetch Facebook data for BYRBJP page using RapidAPI Facebook Scraper3
 *
 * Usage:  node scripts/fetch-facebook.js
 *
 * Reads RAPIDAPI_KEY from .env.local
 * Saves output to data/facebook-data.json + downloads post images
 */

const fs = require("fs");
const path = require("path");
const https = require("https");

// ── Load .env.local ──
require("dotenv").config({ path: path.join(__dirname, "..", ".env.local") });

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST || "facebook-scraper3.p.rapidapi.com";
const FB_PAGE = "BYRBJP";
const IMAGES_DIR = path.join(__dirname, "..", "public", "images", "facebook");
const OUTPUT_FILE = path.join(__dirname, "..", "data", "facebook-data.json");

if (!RAPIDAPI_KEY) {
  console.error("ERROR: RAPIDAPI_KEY not found in .env.local");
  process.exit(1);
}

// ── Helpers ──

function fetchJSON(urlPath) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: RAPIDAPI_HOST,
      path: urlPath,
      method: "GET",
      headers: {
        "x-rapidapi-host": RAPIDAPI_HOST,
        "x-rapidapi-key": RAPIDAPI_KEY,
      },
    };
    const req = https.request(options, (res) => {
      let data = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(data) });
        } catch {
          reject(new Error(`Invalid JSON from ${urlPath}: ${data.slice(0, 500)}`));
        }
      });
    });
    req.on("error", reject);
    req.end();
  });
}

function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    if (!url) return resolve(false);
    const handler = (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        https.get(res.headers.location, handler).on("error", reject);
        return;
      }
      // Don't overwrite a good file with an error page
      if (res.statusCode !== 200) {
        res.resume();
        return resolve(false);
      }
      const stream = fs.createWriteStream(filepath);
      res.pipe(stream);
      stream.on("finish", () => {
        stream.close();
        const size = fs.statSync(filepath).size;
        if (size < 5000) {
          fs.unlinkSync(filepath);
          resolve(false);
        } else {
          resolve(true);
        }
      });
    };
    const mod = url.startsWith("https") ? https : require("http");
    mod.get(url, handler).on("error", reject);
  });
}

function formatTimestamp(ts) {
  if (!ts) return "";
  const d = new Date(typeof ts === "number" ? ts * 1000 : ts);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

// ── Main ──

async function main() {
  console.log("Fetching Facebook data for @" + FB_PAGE + "...\n");
  fs.mkdirSync(IMAGES_DIR, { recursive: true });

  // Step 1: Get Page ID
  console.log("1. Getting page ID...");
  let pageId = null;
  try {
    const idResult = await fetchJSON(
      `/page/page_id?url=https://www.facebook.com/${FB_PAGE}`
    );
    console.log("   Status:", idResult.status);
    if (idResult.status === 200 && idResult.data) {
      pageId = idResult.data.page_id || idResult.data.id || idResult.data;
      console.log("   Page ID:", pageId);
    } else {
      console.log("   Response:", JSON.stringify(idResult.data).slice(0, 200));
    }
  } catch (e) {
    console.log("   Page ID fetch failed:", e.message);
  }

  // Step 2: Get Page Details (uses URL param, not page_id)
  console.log("\n2. Getting page details...");
  let pageDetails = null;
  try {
    const detailsResult = await fetchJSON(
      `/page/details?url=https://www.facebook.com/${FB_PAGE}`
    );
    console.log("   Status:", detailsResult.status);
    if (detailsResult.status === 200) {
      // API wraps data in { results: {...} }
      pageDetails = detailsResult.data.results || detailsResult.data;
      console.log("   Page name:", pageDetails.name || "N/A");
      console.log("   Followers:", pageDetails.followers || "N/A");
      console.log("   Likes:", pageDetails.likes || "N/A");
      console.log("   Verified:", pageDetails.verified || false);
    } else {
      console.log("   Response:", JSON.stringify(detailsResult.data).slice(0, 200));
    }
  } catch (e) {
    console.log("   Details failed:", e.message);
  }

  // Step 3: Get Page Posts with pagination (fetch until we have 4+ posts with images)
  console.log("\n3. Getting page posts...");
  let posts = [];
  const TARGET_POSTS = 4;
  const MAX_PAGES = 3;
  let cursor = null;

  for (let page = 0; page < MAX_PAGES; page++) {
    try {
      const url = cursor
        ? `/page/posts?page_id=${pageId}&cursor=${encodeURIComponent(cursor)}`
        : `/page/posts?page_id=${pageId}`;
      const postsResult = await fetchJSON(url);
      console.log(`   Page ${page + 1} status:`, postsResult.status);

      if (postsResult.status !== 200) {
        console.log("   Response:", JSON.stringify(postsResult.data).slice(0, 300));
        break;
      }

      const rawData = postsResult.data;
      const rawPosts = Array.isArray(rawData)
        ? rawData
        : rawData.results || rawData.posts || rawData.data || [];
      cursor = rawData.cursor || null;

      console.log(`   Posts on this page: ${rawPosts.length}`);

      for (const raw of rawPosts) {
        // Extract image URL
        let imageUrl = null;
        if (raw.image && typeof raw.image === "object" && raw.image.uri) {
          imageUrl = raw.image.uri;
        } else if (raw.image && typeof raw.image === "string") {
          imageUrl = raw.image;
        } else if (raw.video_thumbnail) {
          imageUrl = raw.video_thumbnail;
        } else if (raw.album_preview && Array.isArray(raw.album_preview)) {
          const firstImg = raw.album_preview.find((a) => a.uri || a.url);
          if (firstImg) imageUrl = firstImg.uri || firstImg.url;
        }

        // Skip posts without any visual content
        if (!imageUrl && !raw.message) continue;

        const idx = posts.length;
        const post = {
          id: raw.post_id || raw.id || `post_${idx}`,
          text: raw.message || raw.message_rich || "",
          date: formatTimestamp(raw.timestamp) || raw.date || "",
          image: null,
          localImage: null,
          likes: raw.reactions_count || 0,
          shares: raw.reshare_count || 0,
          comments: raw.comments_count || 0,
          postUrl: raw.url || null,
          reactions: raw.reactions || null,
        };

        if (imageUrl) {
          const imgFile = `post_${idx + 1}.jpg`;
          const imgPath = path.join(IMAGES_DIR, imgFile);
          console.log(`   Downloading image ${idx + 1}: ${imageUrl.slice(0, 80)}...`);
          try {
            const ok = await downloadImage(imageUrl, imgPath);
            if (ok) {
              post.localImage = `/images/facebook/post_${idx + 1}.jpg`;
              console.log(`   -> Saved ${imgFile}`);
            } else {
              console.log(`   -> Image too small, skipped`);
            }
          } catch (e) {
            console.log(`   -> Download failed: ${e.message}`);
          }
        }

        posts.push(post);
      }

      console.log(`   Total posts so far: ${posts.length} (${posts.filter(p => p.localImage).length} with images)`);

      // Stop if we have enough posts with images
      const postsWithImages = posts.filter((p) => p.localImage);
      if (postsWithImages.length >= TARGET_POSTS) break;
      if (!cursor) break;
    } catch (e) {
      console.log("   Posts fetch failed:", e.message);
      break;
    }
  }

  // Step 4: Fallback — try page photos if no posts found
  if (posts.length === 0) {
    console.log("\n4. Trying page photos as fallback...");
    try {
      const photosResult = await fetchJSON(`/page/photos?page_id=${pageId}`);
      console.log("   Status:", photosResult.status);

      if (photosResult.status === 200) {
        const rawData = photosResult.data;
        let rawPhotos = Array.isArray(rawData)
          ? rawData
          : rawData.results || rawData.photos || rawData.data || [];

        if (!Array.isArray(rawPhotos)) {
          const keys = Object.keys(rawData).filter((k) => !isNaN(k));
          rawPhotos = keys.map((k) => rawData[k]);
        }

        console.log("   Photos received:", rawPhotos.length);
        const toProcess = rawPhotos.slice(0, 6);
        for (let i = 0; i < toProcess.length; i++) {
          const raw = toProcess[i];
          const post = {
            id: raw.id || raw.photo_id || `photo_${i}`,
            text: raw.caption || raw.alt_text || raw.message || "",
            date: formatTimestamp(raw.timestamp) || raw.date || "",
            image: null,
            localImage: null,
            likes: raw.reactions_count || raw.likes || 0,
            shares: raw.reshare_count || raw.shares || 0,
            comments: raw.comments_count || raw.comments || 0,
            postUrl: raw.url || raw.link || null,
          };

          const imageUrl =
            (raw.image && typeof raw.image === "object" ? raw.image.uri : raw.image) ||
            raw.source ||
            raw.picture ||
            null;

          if (imageUrl) {
            const imgFile = `post_${i + 1}.jpg`;
            const imgPath = path.join(IMAGES_DIR, imgFile);
            try {
              const ok = await downloadImage(imageUrl, imgPath);
              if (ok) post.localImage = `/images/facebook/post_${i + 1}.jpg`;
            } catch {}
          }

          posts.push(post);
        }
      }
    } catch (e) {
      console.log("   Photos fallback failed:", e.message);
    }
  }

  if (posts.length === 0) {
    console.error("ERROR: no posts fetched — keeping existing data/facebook-data.json");
    process.exit(1);
  }

  // ── Build output ──
  const output = {
    fetchedAt: new Date().toISOString(),
    page: {
      name: pageDetails?.name || "B.Y. Raghavendra",
      username: FB_PAGE,
      followers: pageDetails?.followers || null,
      likes: pageDetails?.likes || null,
      profileImage: pageDetails?.image || null,
      coverImage: pageDetails?.cover_image || null,
      url: `https://www.facebook.com/${FB_PAGE}`,
      verified: pageDetails?.verified || false,
      intro: pageDetails?.intro || null,
      categories: pageDetails?.categories || [],
      email: pageDetails?.email || null,
      website: pageDetails?.website || null,
    },
    posts: posts,
  };

  // Download profile image
  if (output.page.profileImage) {
    const profilePath = path.join(IMAGES_DIR, "profile.jpg");
    try {
      const ok = await downloadImage(output.page.profileImage, profilePath);
      if (ok) {
        output.page.localProfileImage = "/images/facebook/profile.jpg";
        console.log("\n   Profile image saved.");
      }
    } catch {}
  }

  // Save JSON
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2));
  console.log("\n========================================");
  console.log("  Done! Saved to data/facebook-data.json");
  console.log("  Posts fetched:", posts.length);
  console.log("  Posts with images:", posts.filter((p) => p.localImage).length);
  if (output.page.followers) console.log("  Followers:", output.page.followers);
  console.log("========================================\n");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
