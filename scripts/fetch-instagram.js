/**
 * Fetch Instagram data for @byrbjp using RapidAPI Instagram Looter2
 *
 * Usage:  node scripts/fetch-instagram.js
 *
 * Reads RAPIDAPI_KEY + INSTAGRAM_RAPIDAPI_HOST from .env.local
 * Saves output to data/instagram-data.json + downloads post images & profile pic
 */

const fs = require("fs");
const path = require("path");
const https = require("https");

// ── Load .env.local ──
require("dotenv").config({ path: path.join(__dirname, "..", ".env.local") });

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
const RAPIDAPI_HOST = process.env.INSTAGRAM_RAPIDAPI_HOST || "instagram-looter2.p.rapidapi.com";
const IG_USERNAME = "byrbjp";
const IMAGES_DIR = path.join(__dirname, "..", "public", "images", "instagram");
const VIDEOS_DIR = path.join(__dirname, "..", "public", "videos", "instagram");
const OUTPUT_FILE = path.join(__dirname, "..", "data", "instagram-data.json");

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
        if (size < 1000) {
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

function formatCount(n) {
  if (!n && n !== 0) return null;
  const num = typeof n === "string" ? parseInt(n, 10) : n;
  if (isNaN(num)) return String(n);
  if (num >= 100000) return (num / 100000).toFixed(1).replace(/\.0$/, "") + "L";
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  return String(num);
}

// ── Main ──

async function main() {
  console.log("Fetching Instagram data for @" + IG_USERNAME + "...\n");
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
  fs.mkdirSync(VIDEOS_DIR, { recursive: true });

  // Step 1: Get Profile (includes recent posts)
  console.log("1. Getting profile + posts...");
  let profileData = null;
  let posts = [];
  const TARGET_POSTS = 8;

  try {
    const result = await fetchJSON(`/profile?username=${IG_USERNAME}`);
    console.log("   Status:", result.status);

    if (result.status === 200 && result.data) {
      profileData = result.data;
      console.log("   Name:", profileData.full_name || "N/A");
      console.log("   Followers:", profileData.edge_followed_by?.count || "N/A");
      console.log("   Posts count:", profileData.edge_owner_to_timeline_media?.count || "N/A");
      console.log("   Verified:", profileData.is_verified || false);

      // Extract posts from edge_owner_to_timeline_media.edges
      const edges = profileData.edge_owner_to_timeline_media?.edges || [];
      console.log("   Posts in response:", edges.length);

      for (let i = 0; i < edges.length && posts.length < TARGET_POSTS; i++) {
        const node = edges[i].node;
        if (!node) continue;

        const post = {
          id: node.id,
          shortcode: node.shortcode,
          caption: node.edge_media_to_caption?.edges?.[0]?.node?.text || "",
          timestamp: node.taken_at_timestamp,
          likes: node.edge_media_preview_like?.count || node.edge_liked_by?.count || 0,
          comments: node.edge_media_to_comment?.count || 0,
          displayUrl: node.display_url || null,
          thumbnailSrc: node.thumbnail_src || null,
          isVideo: !!node.is_video,
          videoUrl: node.is_video ? (node.video_url || null) : null,
          localImage: null,
          localVideo: null,
          postUrl: `https://www.instagram.com/p/${node.shortcode}/`,
        };

        // Download thumbnail image
        const imgUrl = node.thumbnail_src || node.display_url;
        if (imgUrl) {
          const imgFile = `${posts.length + 1}.jpg`;
          const imgPath = path.join(IMAGES_DIR, imgFile);
          console.log(`   Downloading image ${posts.length + 1}: ${imgUrl.slice(0, 80)}...`);
          try {
            const ok = await downloadImage(imgUrl, imgPath);
            if (ok) {
              post.localImage = `/images/instagram/${imgFile}`;
              console.log(`   -> Saved ${imgFile}`);
            } else {
              console.log(`   -> Image too small, skipped`);
            }
          } catch (e) {
            console.log(`   -> Download failed: ${e.message}`);
          }
        }

        // Download video file for video posts
        if (node.is_video && node.video_url) {
          const vidFile = `${posts.length + 1}.mp4`;
          const vidPath = path.join(VIDEOS_DIR, vidFile);
          console.log(`   Downloading video ${posts.length + 1}: ${node.video_url.slice(0, 80)}...`);
          try {
            const ok = await downloadImage(node.video_url, vidPath);
            if (ok) {
              post.localVideo = `/videos/instagram/${vidFile}`;
              console.log(`   -> Saved ${vidFile}`);
            } else {
              console.log(`   -> Video too small, skipped`);
            }
          } catch (e) {
            console.log(`   -> Video download failed: ${e.message}`);
          }
        }

        posts.push(post);
      }

      console.log(`   Total posts processed: ${posts.length}`);
    } else {
      console.log("   Response:", JSON.stringify(result.data).slice(0, 300));
    }
  } catch (e) {
    console.log("   Profile fetch failed:", e.message);
  }

  if (posts.length === 0) {
    console.error("ERROR: no posts fetched — keeping existing data/instagram-data.json");
    process.exit(1);
  }

  // ── Build output ──
  const followerCount = profileData?.edge_followed_by?.count || null;
  const output = {
    fetchedAt: new Date().toISOString(),
    user: {
      name: profileData?.full_name || "B Y Raghavendra",
      username: IG_USERNAME,
      bio: profileData?.biography || null,
      followers: followerCount,
      followersFormatted: formatCount(followerCount),
      following: profileData?.edge_follow?.count || null,
      postsCount: profileData?.edge_owner_to_timeline_media?.count || null,
      postsCountFormatted: formatCount(profileData?.edge_owner_to_timeline_media?.count),
      profileImage: profileData?.profile_pic_url_hd || profileData?.profile_pic_url || null,
      verified: profileData?.is_verified || false,
      url: `https://www.instagram.com/${IG_USERNAME}/`,
      localProfileImage: null,
    },
    posts: posts,
  };

  // Download profile image
  if (output.user.profileImage) {
    const profilePath = path.join(IMAGES_DIR, "profile.jpg");
    try {
      const ok = await downloadImage(output.user.profileImage, profilePath);
      if (ok) {
        output.user.localProfileImage = "/images/instagram/profile.jpg";
        console.log("\n   Profile image saved.");
      }
    } catch (e) {
      console.log("   Profile image download failed:", e.message);
    }
  }

  // Save JSON
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2));
  console.log("\n========================================");
  console.log("  Done! Saved to data/instagram-data.json");
  console.log("  Posts fetched:", posts.length);
  console.log("  Posts with images:", posts.filter((p) => p.localImage).length);
  console.log("  Videos downloaded:", posts.filter((p) => p.localVideo).length);
  if (output.user.followers) console.log("  Followers:", output.user.followers);
  if (output.user.verified) console.log("  Verified: true");
  console.log("========================================\n");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
