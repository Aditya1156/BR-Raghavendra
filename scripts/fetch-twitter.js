/**
 * Fetch Twitter/X data for @BYRBJP using RapidAPI Twitter API45
 *
 * Usage:  node scripts/fetch-twitter.js
 *
 * Reads RAPIDAPI_KEY + TWITTER_RAPIDAPI_HOST from .env.local
 * Saves output to data/twitter-data.json + downloads profile image
 */

const fs = require("fs");
const path = require("path");
const https = require("https");

// ── Load .env.local ──
require("dotenv").config({ path: path.join(__dirname, "..", ".env.local") });

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
const RAPIDAPI_HOST = process.env.TWITTER_RAPIDAPI_HOST || "twitter-api45.p.rapidapi.com";
const TWITTER_USERNAME = "BYRBJP";
const IMAGES_DIR = path.join(__dirname, "..", "public", "images", "twitter");
const OUTPUT_FILE = path.join(__dirname, "..", "data", "twitter-data.json");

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

function formatTimestamp(ts) {
  if (!ts) return "";
  const d = new Date(ts);
  if (isNaN(d.getTime())) return String(ts);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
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
  console.log("Fetching Twitter/X data for @" + TWITTER_USERNAME + "...\n");
  fs.mkdirSync(IMAGES_DIR, { recursive: true });

  // Step 1: Get User Info via /screenname.php
  console.log("1. Getting user info...");
  let userInfo = null;
  let userId = null;
  try {
    const userResult = await fetchJSON(
      `/screenname.php?screenname=${TWITTER_USERNAME}`
    );
    console.log("   Status:", userResult.status);
    if (userResult.status === 200 && userResult.data) {
      userInfo = userResult.data;
      userId = userInfo.rest_id || userInfo.id;
      console.log("   User ID:", userId);
      console.log("   Name:", userInfo.name || "N/A");
      console.log("   Followers:", userInfo.sub_count || "N/A");
      console.log("   Verified:", userInfo.blue_verified || false);
    } else {
      console.log("   Response:", JSON.stringify(userResult.data).slice(0, 300));
    }
  } catch (e) {
    console.log("   User info fetch failed:", e.message);
  }

  // Step 2: Get User Timeline via /timeline.php
  console.log("\n2. Getting user timeline...");
  let tweets = [];
  const TARGET_TWEETS = 4;
  try {
    const timelineUrl = `/timeline.php?screenname=${TWITTER_USERNAME}`;
    const timelineResult = await fetchJSON(timelineUrl);
    console.log("   Status:", timelineResult.status);

    if (timelineResult.status === 200 && timelineResult.data) {
      const rawData = timelineResult.data;
      // API may return { timeline: [...] } or direct array
      let rawTweets = Array.isArray(rawData)
        ? rawData
        : rawData.timeline || rawData.tweets || rawData.data || rawData.results || [];

      if (!Array.isArray(rawTweets)) rawTweets = [];

      console.log("   Tweets received:", rawTweets.length);

      for (const raw of rawTweets) {
        if (tweets.length >= TARGET_TWEETS) break;

        // Skip retweets (they start with "RT @")
        const tweetText = raw.text || raw.display_text || "";
        if (tweetText.startsWith("RT @")) continue;

        const tweet = {
          id: raw.tweet_id || raw.rest_id || raw.id || `tweet_${tweets.length}`,
          text: tweetText,
          date: formatTimestamp(raw.created_at) || "",
          likes: raw.favorites || raw.likes || raw.favorite_count || 0,
          retweets: raw.retweets || raw.retweet_count || 0,
          replies: raw.replies || raw.reply_count || 0,
          views: raw.views || 0,
          bookmarks: raw.bookmarks || raw.bookmark_count || 0,
          tweetUrl: `https://x.com/${TWITTER_USERNAME}/status/${raw.tweet_id || raw.rest_id || raw.id || ""}`,
          media: null,
          localMedia: null,
        };

        // Extract media - API45 may use different structures
        let mediaUrl = null;
        if (raw.media && raw.media.photo && Array.isArray(raw.media.photo)) {
          mediaUrl = raw.media.photo[0]?.media_url_https || raw.media.photo[0]?.url || null;
        } else if (raw.media && raw.media.video && Array.isArray(raw.media.video)) {
          mediaUrl = raw.media.video[0]?.media_url_https || null;
        } else if (raw.entities && raw.entities.media && Array.isArray(raw.entities.media)) {
          mediaUrl = raw.entities.media[0]?.media_url_https || null;
        } else if (raw.media_url) {
          mediaUrl = raw.media_url;
        }

        if (mediaUrl) {
          tweet.media = mediaUrl;
          const imgFile = `tweet_${tweets.length + 1}.jpg`;
          const imgPath = path.join(IMAGES_DIR, imgFile);
          console.log(`   Downloading media ${tweets.length + 1}: ${mediaUrl.slice(0, 80)}...`);
          try {
            const ok = await downloadImage(mediaUrl, imgPath);
            if (ok) {
              tweet.localMedia = `/images/twitter/tweet_${tweets.length + 1}.jpg`;
              console.log(`   -> Saved ${imgFile}`);
            } else {
              console.log(`   -> Image too small, skipped`);
            }
          } catch (e) {
            console.log(`   -> Download failed: ${e.message}`);
          }
        }

        tweets.push(tweet);
      }

      console.log(`   Total tweets processed: ${tweets.length}`);
    } else {
      console.log("   Response:", JSON.stringify(timelineResult.data).slice(0, 300));
    }
  } catch (e) {
    console.log("   Timeline fetch failed:", e.message);
  }

  if (tweets.length === 0) {
    console.error("ERROR: no tweets fetched — keeping existing data/twitter-data.json");
    process.exit(1);
  }

  // ── Build output ──
  const output = {
    fetchedAt: new Date().toISOString(),
    user: {
      name: userInfo?.name || "B.Y. Raghavendra",
      username: TWITTER_USERNAME,
      followers: userInfo?.sub_count || null,
      followersFormatted: formatCount(userInfo?.sub_count),
      following: userInfo?.friends || null,
      tweetCount: userInfo?.statuses_count || null,
      profileImage: userInfo?.avatar || null,
      bannerImage: userInfo?.header_image || null,
      bio: userInfo?.desc || null,
      verified: userInfo?.blue_verified || false,
      url: `https://x.com/${TWITTER_USERNAME}`,
      localProfileImage: null,
    },
    tweets: tweets,
  };

  // Download profile image
  if (output.user.profileImage) {
    // Get higher resolution image (replace _normal with _400x400)
    const hiResUrl = output.user.profileImage.replace(/_normal\./, "_400x400.");
    const profilePath = path.join(IMAGES_DIR, "profile.jpg");
    try {
      const ok = await downloadImage(hiResUrl, profilePath);
      if (ok) {
        output.user.localProfileImage = "/images/twitter/profile.jpg";
        console.log("\n   Profile image saved.");
      } else {
        // Try original URL
        const ok2 = await downloadImage(output.user.profileImage, profilePath);
        if (ok2) {
          output.user.localProfileImage = "/images/twitter/profile.jpg";
          console.log("\n   Profile image saved (original size).");
        }
      }
    } catch (e) {
      console.log("   Profile image download failed:", e.message);
    }
  }

  // Save JSON
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2));
  console.log("\n========================================");
  console.log("  Done! Saved to data/twitter-data.json");
  console.log("  Tweets fetched:", tweets.length);
  if (output.user.followers) console.log("  Followers:", output.user.followers);
  if (output.user.verified) console.log("  Verified: true");
  console.log("========================================\n");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
