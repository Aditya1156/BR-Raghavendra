import Image from "next/image";
import { socialLinks } from "@/data/navigation";
import InstagramVideo from "./InstagramVideo";
import rawFacebookData from "@/data/facebook-data.json";
import rawTwitterData from "@/data/twitter-data.json";
import rawInstagramData from "@/data/instagram-data.json";

interface FacebookApiPost {
  id?: string;
  text?: string;
  date?: string;
  image?: string | null;
  localImage?: string | null;
  likes?: number;
  shares?: number;
  comments?: number;
  postUrl?: string | null;
}

interface FacebookData {
  fetchedAt: string;
  page: {
    name: string;
    username: string;
    followers: number | string | null;
    likes: number | string | null;
    profileImage: string | null;
    coverImage: string | null;
    url: string;
    localProfileImage?: string;
    verified?: boolean;
    intro?: string | null;
    categories?: string[];
    email?: string | null;
    website?: string | null;
  };
  posts: FacebookApiPost[];
}

const facebookData = rawFacebookData as FacebookData;

interface TwitterApiTweet {
  id?: string;
  text?: string;
  date?: string;
  likes?: number;
  retweets?: number;
  replies?: number;
  views?: number | string;
  bookmarks?: number;
  tweetUrl?: string | null;
  media?: string | null;
  localMedia?: string | null;
}

interface TwitterData {
  fetchedAt: string;
  user: {
    name: string;
    username: string;
    followers: number | string | null;
    followersFormatted: string | null;
    following: number | null;
    tweetCount: number | null;
    profileImage: string | null;
    bannerImage: string | null;
    bio: string | null;
    verified: boolean;
    url: string;
    localProfileImage: string | null;
  };
  tweets: TwitterApiTweet[];
}

const twitterData = rawTwitterData as TwitterData;

interface InstagramApiPost {
  id?: string;
  shortcode?: string;
  caption?: string;
  timestamp?: number;
  likes?: number;
  comments?: number;
  isVideo?: boolean;
  localImage?: string | null;
  localVideo?: string | null;
  postUrl?: string | null;
}

interface InstagramData {
  fetchedAt: string;
  user: {
    name: string;
    username: string;
    bio: string | null;
    followers: number | null;
    followersFormatted: string | null;
    following: number | null;
    postsCount: number | null;
    postsCountFormatted: string | null;
    profileImage: string | null;
    verified: boolean;
    url: string;
    localProfileImage: string | null;
  };
  posts: InstagramApiPost[];
}

const instagramData = rawInstagramData as InstagramData;

/* ── Real-time data (fetched 24 Feb 2026) ── */
const stats = {
  instagram: { count: "77.6K", label: "Followers", posts: "5,842" },
  facebook: { count: "3.27L", label: "Followers" },
  twitter: { count: "64.4K", label: "Followers" },
  youtube: { count: "6.32M", label: "Subscribers" },
};

/* ── Static fallback for Instagram posts ── */
const fallbackInstagramPosts = [
  { shortcode: "DVIWjw8jzX4", image: "/images/instagram/1.jpg", likes: 158 },
  { shortcode: "DVIP7unj-GA", image: "/images/instagram/2.jpg", likes: 379 },
  { shortcode: "DVH8ZTnjzfb", image: "/images/instagram/3.jpg", likes: 6360 },
  { shortcode: "DVDLORkD1Bc", image: "/images/instagram/4.jpg", likes: 3371 },
  { shortcode: "DVDLt07jxIQ", image: "/images/instagram/5.jpg", likes: 532 },
  { shortcode: "DVBpSEHD-ty", image: "/images/instagram/6.jpg", likes: 235 },
  { shortcode: "DU-wzlqD-Pp", image: "/images/instagram/8.jpg", likes: 164 },
  { shortcode: "DU-jmD0j2Np", image: "/images/instagram/9.jpg", likes: 1772 },
];

/* ── Static fallback for Twitter/X posts (used when API data is empty) ── */
const fallbackTweets = [
  {
    id: "2026146797023080888",
    text: "\u0CB6\u0CBF\u0CB5\u0CAE\u0CCA\u0C97\u0CCD\u0C97 \u0C9C\u0CA8\u0CA4\u0CC6\u0C97\u0CC6 \u0C95\u0CCB\u0C9F\u0CC6 \u0CB6\u0CCD\u0CB0\u0CC0 \u0CAE\u0CBE\u0CB0\u0CBF\u0C95\u0CBE\u0C82\u0CAC\u0CBE \u0CA6\u0CC7\u0CB5\u0CBF\u0CAF \u0C9C\u0CBE\u0CA4\u0CCD\u0CB0\u0CBE \u0CAE\u0CB9\u0CCB\u0CA4\u0CCD\u0CB8\u0CB5\u0CA6 \u0CB6\u0CC1\u0CAD\u0CBE\u0CB6\u0CAF\u0C97\u0CB3\u0CC1. \u0CA8\u0CBE\u0CA1\u0CBF\u0CA8 \u0CB8\u0CAE\u0CB8\u0CCD\u0CA4 \u0CAD\u0C95\u0CCD\u0CA4\u0CB0\u0CBF\u0C97\u0CC6 \u0CB6\u0CCD\u0CB0\u0CC0 \u0CAE\u0CBE\u0CB0\u0CBF\u0C95\u0CBE\u0C82\u0CAC\u0CBE \u0CA6\u0CC7\u0CB5\u0CBF\u0CAF\u0CC1 \u0CB8\u0C95\u0CB2 \u0CB0\u0CC0\u0CA4\u0CBF\u0CAF \u0CB8\u0CA8\u0CCD\u0CAE\u0C82\u0C97\u0CB3\u0CB5\u0CA8\u0CCD\u0CA8\u0CC1\u0C82\u0C9F\u0CC1 \u0CAE\u0CBE\u0CA1\u0CB2\u0CBF \u0C8E\u0C82\u0CA6\u0CC1 \u0CAA\u0CCD\u0CB0\u0CBE\u0CB0\u0CCD\u0CA5\u0CBF\u0CB8\u0CC1\u0CA4\u0CCD\u0CA4\u0CC7\u0CA8\u0CC6.",
    date: "24 Feb 2026",
    likes: 11,
    retweets: 0,
  },
  {
    id: "2025463229955313945",
    text: "\u0CAA\u0CCD\u0CB0\u0CA7\u0CBE\u0CA8\u0CBF \u0CB6\u0CCD\u0CB0\u0CC0 \u0CA8\u0CB0\u0CC7\u0C82\u0CA6\u0CCD\u0CB0 \u0CAE\u0CCB\u0CA6\u0CBF \u0C85\u0CB5\u0CB0 \u0CAE\u0CA8\u0CCD\u200C \u0C95\u0CC0 \u0CAC\u0CBE\u0CA4\u0CCD \u0C95\u0CBE\u0CB0\u0CCD\u0CAF\u0C95\u0CCD\u0CB0\u0CAE!!! \u0CB6\u0CBF\u0C95\u0CBE\u0CB0\u0CBF\u0CAA\u0CC1\u0CB0 \u0CA4\u0CBE\u0CB2\u0CCD\u0CB2\u0CC2\u0C95\u0CBF\u0CA8 \u0CAE\u0CC1\u0CA1\u0CCD\u0CA8\u0CB3\u0CCD\u0CB3\u0CBF \u0C97\u0CCD\u0CB0\u0CBE\u0CAE\u0CA6 \u0CAC\u0CC2\u0CA4\u0CCD \u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CC6 138\u0CB0 \u0CB5\u0CCD\u0CAF\u0CBE\u0CAA\u0CCD\u0CA4\u0CBF\u0CAF\u0CB2\u0CCD\u0CB2\u0CBF \u0CAE\u0CA8\u0CCD\u200C \u0C95\u0CC0 \u0CAC\u0CBE\u0CA4\u0CCD \u0C95\u0CBE\u0CB0\u0CCD\u0CAF\u0C95\u0CCD\u0CB0\u0CAE\u0CB5\u0CA8\u0CCD\u0CA8\u0CC1 \u0CB5\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0CAF\u0CBF\u0CA4\u0CC1.",
    date: "22 Feb 2026",
    likes: 8,
    retweets: 1,
  },
  {
    id: "2025236162131230868",
    text: "\u0CB6\u0CA4\u0CAE\u0CBE\u0CA8 \u0C95\u0CB5\u0CBF\u0C97\u0CC6 \u0CB6\u0CCD\u0CB0\u0CA6\u0CCD\u0CA7\u0CBE\u0C82\u0C9C\u0CB2\u0CBF \u2014 \u0C95\u0CBE\u0CB5\u0CCD\u0CAF\u0CB8\u0CCC\u0CB0\u0CAD\u0CA6 \u0CB8\u0CCA\u0CAC\u0C97\u0CC1. \u0CB6\u0CBF\u0CB5\u0CAE\u0CCA\u0C97\u0CCD\u0C97\u0CA6 \u0C95\u0CB0\u0CCD\u0CA8\u0CBE\u0C9F\u0C95 \u0CB8\u0C82\u0C98\u0CA6\u0CB2\u0CCD\u0CB2\u0CBF \u0CB0\u0CBE\u0CB7\u0CCD\u0C9F\u0CCD\u0CB0\u0C95\u0CB5\u0CBF \u0CA1\u0CBE. \u0C9C\u0CBF. \u0C8E\u0CB8\u0CCD. \u0CB6\u0CBF\u0CB5\u0CB0\u0CC1\u0CA6\u0CCD\u0CB0\u0CAA\u0CCD\u0CAA \u0C85\u0CB5\u0CB0 \u0C9C\u0CA8\u0CCD\u0CAE\u0CB6\u0CA4\u0CAE\u0CBE\u0CA8\u0CCB\u0CA4\u0CCD\u0CB8\u0CB5\u0CA6 \u0C95\u0CBE\u0CB5\u0CCD\u0CAF\u0CB8\u0CCC\u0CB0\u0CAD \u0CB9\u0CBE\u0C97\u0CC2 \u0C9C\u0CBF.\u0C8E\u0CB8\u0CCD\u200C.\u0C8E\u0CB8\u0CCD\u200C. \u0CAA\u0CC1\u0CB0\u0CB8\u0CCD\u0C95\u0CBE\u0CB0 \u0CB8\u0CAE\u0CBE\u0CB0\u0C82\u0CAD \u0CAD\u0CBE\u0CB5\u0CAA\u0CC2\u0CB0\u0CCD\u0CA3\u0CB5\u0CBE\u0C97\u0CBF \u0CA8\u0CC6\u0CB0\u0CB5\u0CC7\u0CB0\u0CBF\u0CA4\u0CC1.",
    date: "21 Feb 2026",
    likes: 16,
    retweets: 1,
  },
  {
    id: "2025102796669026764",
    text: "\u0C85\u0CAD\u0CBF\u0CB5\u0CC3\u0CA6\u0CCD\u0CA7\u0CBF\u0CAF \u0CA6\u0CBF\u0C95\u0CCD\u0C95\u0CBF\u0CA8\u0CB2\u0CCD\u0CB2\u0CBF \u0CB6\u0CBF\u0CB5\u0CAE\u0CCA\u0C97\u0CCD\u0C97 \u0CB2\u0CCB\u0C95\u0CB8\u0CAD\u0CBE \u0C95\u0CCD\u0CB7\u0CC7\u0CA4\u0CCD\u0CB0!!! \u0CAC\u0CC8\u0C82\u0CA6\u0CC2\u0CB0\u0CC1 \u0CA4\u0CBE\u0CB2\u0CC2\u0C95\u0CBF\u0CA8\u0CB2\u0CCD\u0CB2\u0CBF \u0CB0\u0CB8\u0CCD\u0CA4\u0CC6, \u0C95\u0CC1\u0CA1\u0CBF\u0CAF\u0CC1\u0CB5 \u0CA8\u0CC0\u0CB0\u0CC1, \u0C86\u0CB0\u0CCB\u0C97\u0CCD\u0CAF, \u0CB6\u0CBF\u0C95\u0CCD\u0CB7\u0CA3 \u0CB9\u0CBE\u0C97\u0CC2 \u0C89\u0CA6\u0CCD\u0CAF\u0CCB\u0C97 \u0C95\u0CCD\u0CB7\u0CC7\u0CA4\u0CCD\u0CB0\u0C97\u0CB3\u0CB2\u0CCD\u0CB2\u0CBF \u0CB9\u0CB2\u0CB5\u0CC1 \u0CAE\u0CB9\u0CA4\u0CCD\u0CB5\u0CA6 \u0CAF\u0CCB\u0C9C\u0CA8\u0CC6\u0C97\u0CB3\u0CA8\u0CCD\u0CA8\u0CC1 \u0CAF\u0CB6\u0CB8\u0CCD\u0CB5\u0CBF\u0CAF\u0CBE\u0C97\u0CBF \u0C9C\u0CBE\u0CB0\u0CBF\u0C97\u0CC6 \u0CA4\u0C82\u0CA6\u0CBF\u0CA6\u0CCD\u0CA6\u0CC7\u0CB5\u0CC6.",
    date: "21 Feb 2026",
    likes: 11,
    retweets: 2,
  },
];

/* ── Static fallback for Facebook posts (used when API data is empty) ── */
const fallbackFbPosts = [
  {
    text: "\u0CB6\u0CBF\u0CB5\u0CAE\u0CCA\u0C97\u0CCD\u0C97 \u0CA8\u0C97\u0CB0\u0CA6 \u0CB5\u0CBF\u0CA6\u0CCD\u0CAF\u0CBE\u0CA8\u0C97\u0CB0\u0CA6\u0CB2\u0CCD\u0CB2\u0CBF\u0CB0\u0CC1\u0CB5 \u0CAA\u0CCD\u0CB0\u0CB8\u0CBE\u0CB0 \u0CAD\u0CBE\u0CB0\u0CA4\u0CBF \u0C95\u0CC7\u0C82\u0CA6\u0CCD\u0CB0\u0CA6\u0CB2\u0CCD\u0CB2\u0CBF \u0CA8\u0CC2\u0CA4\u0CA8\u0CB5\u0CBE\u0C97\u0CBF 10 kW Transmitter \u0CB2\u0CCB\u0C95\u0CBE\u0CB0\u0CCD\u0CAA\u0CA3\u0CC6 \u0C95\u0CBE\u0CB0\u0CCD\u0CAF\u0C95\u0CCD\u0CB0\u0CAE.",
    date: "24 Feb 2026",
    image: "/images/instagram/1.jpg",
    likes: 245,
    shares: 32,
  },
  {
    text: "\u0CA6\u0CA3\u0CBF\u0CB5\u0CB0\u0CBF\u0CAF\u0CA6 \u0CA7\u0CC0\u0CAE\u0C82\u0CA4 \u0C9C\u0CA8\u0CA8\u0CBE\u0CAF\u0C95\u0CA8\u0CBF\u0C97\u0CC6 \u0C97\u0CCC\u0CB0\u0CB5 \u0CA8\u0CAE\u0CA8\u0C97\u0CB3\u0CC1. \u0CB6\u0CCD\u0CB0\u0CC0 \u0CAC\u0CBF.\u0C8E\u0CB8\u0CCD. \u0CAF\u0CA1\u0CBF\u0CAF\u0CC2\u0CB0\u0CAA\u0CCD\u0CAA\u0CA8\u0CB5\u0CB0 \u0C85\u0CAD\u0CBF\u0CAE\u0CBE\u0CA8\u0CBF \u0CAC\u0CB3\u0C97, \u0CB6\u0CBF\u0CB5\u0CAE\u0CCA\u0C97\u0CCD\u0C97.",
    date: "24 Feb 2026",
    image: "/images/instagram/2.jpg",
    likes: 512,
    shares: 67,
  },
  {
    text: "\u0CB6\u0CBF\u0CB5\u0CAE\u0CCA\u0C97\u0CCD\u0C97 \u0C9C\u0CA8\u0CA4\u0CC6\u0C97\u0CC6 \u0CB9\u0CBE\u0C97\u0CC2 \u0CB8\u0CAE\u0CB8\u0CCD\u0CA4 \u0CAD\u0C95\u0CCD\u0CA4\u0CB0\u0CBF\u0C97\u0CC6 \u0CB6\u0CCD\u0CB0\u0CC0 \u0CAE\u0CBE\u0CB0\u0CBF\u0C95\u0CBE\u0C82\u0CAC\u0CBE \u0CA6\u0CC7\u0CB5\u0CBF\u0CAF\u0CC1 \u0CB8\u0C95\u0CB2 \u0CB0\u0CC0\u0CA4\u0CBF\u0CAF \u0CB8\u0CA8\u0CCD\u0CAE\u0C82\u0C97\u0CB3\u0CB5\u0CA8\u0CCD\u0CA8\u0CC1\u0C82\u0C9F\u0CC1 \u0CAE\u0CBE\u0CA1\u0CB2\u0CBF \u0C8E\u0C82\u0CA6\u0CC1 \u0CAA\u0CCD\u0CB0\u0CBE\u0CB0\u0CCD\u0CA5\u0CBF\u0CB8\u0CC1\u0CA4\u0CCD\u0CA4\u0CC7\u0CA8\u0CC6.",
    date: "24 Feb 2026",
    image: "/images/instagram/3.jpg",
    likes: 1840,
    shares: 156,
  },
  {
    text: "\u0CAF\u0CC1\u0CB5\u0CB6\u0C95\u0CCD\u0CA4\u0CBF\u0C97\u0CC6 \u0C89\u0CA6\u0CCD\u0CAF\u0CCB\u0C97\u0CA6 \u0CAC\u0CC6\u0CB3\u0C95\u0CC1 \u2014 \u0CB6\u0CBF\u0C95\u0CBE\u0CB0\u0CBF\u0CAA\u0CC1\u0CB0\u0CA6\u0CB2\u0CCD\u0CB2\u0CBF \u0CAD\u0CB5\u0CCD\u0CAF \u0C89\u0CA6\u0CCD\u0CAF\u0CCB\u0C97 \u0CAE\u0CC7\u0CB3!!! \u0CB8\u0CCD\u0CB5\u0CBE\u0CAE\u0CBF \u0CB5\u0CBF\u0CB5\u0CC7\u0C95\u0CBE\u0CA8\u0C82\u0CA6 \u0CB5\u0CBF\u0CA6\u0CCD\u0CAF\u0CBE \u0CB8\u0C82\u0CB8\u0CCD\u0CA5\u0CC6 \u0CAE\u0CA4\u0CCD\u0CA4\u0CC1 \u0C86\u0CB3\u0CCD\u0CB5\u0CBE\u0CB8\u0CCD \u0C8E\u0C9C\u0CC1\u0C95\u0CC7\u0CB6\u0CA8\u0CCD \u0CAB\u0CCC\u0C82\u0CA1\u0CC7\u0CB6\u0CA8\u0CCD \u0CB8\u0CB9\u0CAF\u0CCB\u0C97\u0CA6\u0CB2\u0CCD\u0CB2\u0CBF.",
    date: "20 Feb 2026",
    image: "/images/instagram/9.jpg",
    likes: 890,
    shares: 94,
  },
];

interface FbPost {
  text: string;
  date: string;
  image: string;
  likes: number;
  shares: number;
  comments?: number;
  postUrl?: string;
}

/* ── Resolve Facebook posts: use API data if available, else fallback ── */
function getFacebookPosts(): FbPost[] {
  if (facebookData.posts && facebookData.posts.length > 0) {
    return facebookData.posts.slice(0, 4).map((post) => ({
      text: post.text || "",
      date: post.date || "",
      image: post.localImage || post.image || "/images/instagram/1.jpg",
      likes: typeof post.likes === "number" ? post.likes : 0,
      shares: typeof post.shares === "number" ? post.shares : 0,
      comments: typeof post.comments === "number" ? post.comments : 0,
      postUrl: post.postUrl || socialLinks.facebook,
    }));
  }
  return fallbackFbPosts;
}

interface IgPost {
  shortcode: string;
  image: string;
  likes: number;
  isVideo?: boolean;
  localVideo?: string | null;
}

/* ── Resolve Instagram posts: use API data if available, else fallback ── */
function getInstagramPosts(): IgPost[] {
  if (instagramData.posts && instagramData.posts.length > 0) {
    return instagramData.posts.slice(0, 8).map((post, i) => ({
      shortcode: post.shortcode || "",
      image: post.localImage || `/images/instagram/${i + 1}.jpg`,
      likes: typeof post.likes === "number" ? post.likes : 0,
      isVideo: post.isVideo || false,
      localVideo: post.localVideo || null,
    }));
  }
  return fallbackInstagramPosts;
}

function getInstagramStats() {
  if (instagramData.user && instagramData.user.followersFormatted) {
    return instagramData.user.followersFormatted;
  }
  return stats.instagram.count;
}

function getInstagramPostsCount() {
  if (instagramData.user && instagramData.user.postsCountFormatted) {
    return instagramData.user.postsCountFormatted;
  }
  return stats.instagram.posts;
}

function getFacebookStats() {
  if (facebookData.page && facebookData.page.followers) {
    const f = facebookData.page.followers;
    if (typeof f === "number") {
      if (f >= 100000) return (f / 100000).toFixed(1).replace(/\.0$/, "") + "L+";
      if (f >= 1000) return (f / 1000).toFixed(1).replace(/\.0$/, "") + "K";
      return String(f);
    }
    return String(f);
  }
  return stats.facebook.count;
}

interface Tweet {
  id: string;
  text: string;
  date: string;
  likes: number;
  retweets: number;
  replies?: number;
  views?: number;
  tweetUrl?: string;
}

/* ── Resolve Twitter/X tweets: use API data if available, else fallback ── */
function getTwitterTweets(): Tweet[] {
  if (twitterData.tweets && twitterData.tweets.length > 0) {
    return twitterData.tweets.slice(0, 4).map((tweet) => ({
      id: tweet.id || "",
      text: tweet.text || "",
      date: tweet.date || "",
      likes: typeof tweet.likes === "number" ? tweet.likes : 0,
      retweets: typeof tweet.retweets === "number" ? tweet.retweets : 0,
      replies: typeof tweet.replies === "number" ? tweet.replies : 0,
      views: typeof tweet.views === "number" ? tweet.views : 0,
      tweetUrl: tweet.tweetUrl || `https://x.com/BYRBJP/status/${tweet.id}`,
    }));
  }
  return fallbackTweets;
}

function getTwitterStats() {
  if (twitterData.user && twitterData.user.followersFormatted) {
    return twitterData.user.followersFormatted;
  }
  if (twitterData.user && twitterData.user.followers) {
    const f = twitterData.user.followers;
    if (typeof f === "number") {
      if (f >= 100000) return (f / 100000).toFixed(1).replace(/\.0$/, "") + "L";
      if (f >= 1000) return (f / 1000).toFixed(1).replace(/\.0$/, "") + "K";
      return String(f);
    }
    return String(f);
  }
  return stats.twitter.count;
}

function formatLikes(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  return String(n);
}

export default function SocialFeed() {
  const fbPosts = getFacebookPosts();
  const fbFollowers = getFacebookStats();
  const fetchDate = facebookData.fetchedAt
    ? new Date(facebookData.fetchedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : null;
  const tweets = getTwitterTweets();
  const twitterFollowers = getTwitterStats();
  const twitterFetchDate = twitterData.fetchedAt
    ? new Date(twitterData.fetchedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : null;
  const hasTwitterApiData = twitterData.tweets && twitterData.tweets.length > 0;
  const instagramPosts = getInstagramPosts();
  const igFollowers = getInstagramStats();
  const igPostsCount = getInstagramPostsCount();
  const igFetchDate = instagramData.fetchedAt
    ? new Date(instagramData.fetchedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : null;
  const hasInstagramApiData = instagramData.posts && instagramData.posts.length > 0;

  return (
    <section className="bg-gray-950 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />

      <div className="relative container-custom py-20 px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="w-8 h-0.5 bg-saffron mx-auto mb-5" />
          <h2 className="font-heading font-extrabold text-white tracking-tight">
            Stay Connected
          </h2>
          <p className="text-gray-500 text-sm mt-3">Follow for the latest updates, news, and constituency work</p>
        </div>

        {/* ── Platform Stats Row ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {/* Instagram */}
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-white/[0.04] backdrop-blur rounded-2xl p-6 border border-transparent hover:bg-white/[0.07] transition-all duration-300"
            style={{ backgroundClip: "padding-box" }}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 opacity-30 group-hover:opacity-60 transition-opacity -z-10" />
            <div className="absolute inset-[1px] rounded-[15px] bg-gray-950 -z-10" />
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center text-white shadow-lg shadow-pink-500/20">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Instagram</p>
                <p className="text-[10px] text-gray-500">@byrbjp</p>
              </div>
            </div>
            <p className="font-heading font-extrabold text-2xl text-white tracking-tight">{igFollowers}</p>
            <div className="flex items-center justify-between mt-1">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Followers</p>
              <span className="text-[10px] text-pink-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">Follow &rarr;</span>
            </div>
          </a>

          {/* Facebook — dynamic count */}
          <a
            href={socialLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-white/[0.04] backdrop-blur rounded-2xl p-6 border border-transparent hover:bg-white/[0.07] transition-all duration-300"
            style={{ backgroundClip: "padding-box" }}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 opacity-30 group-hover:opacity-60 transition-opacity -z-10" />
            <div className="absolute inset-[1px] rounded-[15px] bg-gray-950 -z-10" />
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Facebook</p>
                <p className="text-[10px] text-gray-500">@BYRBJP</p>
              </div>
            </div>
            <p className="font-heading font-extrabold text-2xl text-white tracking-tight">{fbFollowers}</p>
            <div className="flex items-center justify-between mt-1">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Followers</p>
              <span className="text-[10px] text-blue-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">Like &rarr;</span>
            </div>
          </a>

          {/* Twitter/X */}
          <a
            href={socialLinks.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-white/[0.04] backdrop-blur rounded-2xl p-6 border border-transparent hover:bg-white/[0.07] transition-all duration-300"
            style={{ backgroundClip: "padding-box" }}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gray-400 to-gray-300 opacity-30 group-hover:opacity-60 transition-opacity -z-10" />
            <div className="absolute inset-[1px] rounded-[15px] bg-gray-950 -z-10" />
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-gray-900 shadow-lg shadow-white/10">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-white">X (Twitter)</p>
                <p className="text-[10px] text-gray-500">@BYRBJP</p>
              </div>
            </div>
            <p className="font-heading font-extrabold text-2xl text-white tracking-tight">{twitterFollowers}</p>
            <div className="flex items-center justify-between mt-1">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Followers</p>
              <span className="text-[10px] text-gray-300 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">Follow &rarr;</span>
            </div>
          </a>

          {/* YouTube */}
          <a
            href={socialLinks.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-white/[0.04] backdrop-blur rounded-2xl p-6 border border-transparent hover:bg-white/[0.07] transition-all duration-300"
            style={{ backgroundClip: "padding-box" }}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-red-600 to-red-400 opacity-30 group-hover:opacity-60 transition-opacity -z-10" />
            <div className="absolute inset-[1px] rounded-[15px] bg-gray-950 -z-10" />
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-600/20">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-white">YouTube</p>
                <p className="text-[10px] text-gray-500">@bjp</p>
              </div>
            </div>
            <p className="font-heading font-extrabold text-2xl text-white tracking-tight">{stats.youtube.count}</p>
            <div className="flex items-center justify-between mt-1">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">{stats.youtube.label}</p>
              <span className="text-[10px] text-red-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">Subscribe &rarr;</span>
            </div>
          </a>
        </div>

        {/* ── Instagram Feed ── */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-full" />
                <Image
                  src={instagramData.user.localProfileImage || "/images/instagram/profile.jpg"}
                  alt="@byrbjp"
                  width={48}
                  height={48}
                  className="relative w-12 h-12 rounded-full object-cover border-2 border-gray-950"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-white">{instagramData.user.name || "B Y Raghavendra"}</p>
                  {instagramData.user.verified && (
                    <svg className="w-3.5 h-3.5 text-blue-400" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
                  )}
                </div>
                <p className="text-[10px] text-gray-500">
                  {igPostsCount} posts &middot; {igFollowers} followers
                  {hasInstagramApiData && igFetchDate && (
                    <span className="ml-1 text-green-500">&middot; Updated {igFetchDate}</span>
                  )}
                </p>
              </div>
            </div>
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white text-xs font-semibold hover:shadow-lg hover:shadow-pink-500/25 transition-all"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              Follow on Instagram
            </a>
          </div>

          <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
            {instagramPosts.map((post) => (
              <div
                key={post.shortcode}
                className="group relative aspect-square bg-gray-800 rounded-lg sm:rounded-xl overflow-hidden"
              >
                {post.isVideo && post.localVideo ? (
                  <InstagramVideo src={post.localVideo} poster={post.image} />
                ) : (
                  <Image
                    src={post.image}
                    alt="Instagram post"
                    fill
                    sizes="(max-width: 640px) 25vw, 20vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                )}
                {/* Video indicator */}
                {post.isVideo && (
                  <div className="absolute top-2 right-2 z-10 pointer-events-none">
                    <svg className="w-5 h-5 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                )}
                {/* Hover overlay with likes + link */}
                <a
                  href={`https://www.instagram.com/p/${post.shortcode}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center"
                >
                  <div className="flex items-center gap-1.5 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    <span className="text-xs font-bold">{formatLikes(post.likes)}</span>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* Mobile follow button */}
          <div className="text-center mt-5 sm:hidden">
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white text-xs font-semibold"
            >
              Follow on Instagram
            </a>
          </div>
        </div>

        {/* ── Latest from X (Twitter) ── */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              {twitterData.user.localProfileImage ? (
                <Image
                  src={twitterData.user.localProfileImage}
                  alt="@BYRBJP"
                  width={44}
                  height={44}
                  className="w-11 h-11 rounded-full object-cover border-2 border-gray-800"
                />
              ) : (
                <Image
                  src="/images/twitter/profile.jpg"
                  alt="@BYRBJP"
                  width={44}
                  height={44}
                  className="w-11 h-11 rounded-full object-cover border-2 border-gray-800"
                />
              )}
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="text-sm font-bold text-white">{twitterData.user.name || "B Y Raghavendra"}</p>
                  {(twitterData.user.verified || true) && (
                    <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 24 24"><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z"/></svg>
                  )}
                </div>
                <p className="text-[10px] text-gray-500">
                  @BYRBJP &middot; {twitterFollowers} followers
                  {hasTwitterApiData && twitterFetchDate && (
                    <span className="ml-1 text-green-500">&middot; Updated {twitterFetchDate}</span>
                  )}
                </p>
              </div>
            </div>
            <a
              href={socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex px-5 py-2 rounded-full bg-white text-black text-xs font-bold hover:bg-gray-200 transition-colors"
            >
              Follow on X
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {tweets.map((tweet) => (
              <a
                key={tweet.id}
                href={tweet.tweetUrl || `https://x.com/BYRBJP/status/${tweet.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-white/[0.04] border border-white/[0.06] rounded-xl p-5 hover:bg-white/[0.07] hover:border-white/[0.12] transition-all"
              >
                <div className="flex items-start gap-3 mb-3">
                  <Image src={twitterData.user.localProfileImage || "/images/twitter/profile.jpg"} alt="" width={32} height={32} className="w-8 h-8 rounded-full flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white">{twitterData.user.name || "B Y Raghavendra"}</span>
                      <svg className="w-3 h-3 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z"/></svg>
                      <span className="text-[10px] text-gray-600">@BYRBJP</span>
                    </div>
                    <p className="text-[10px] text-gray-600 mt-0.5">{tweet.date}</p>
                  </div>
                  <svg className="w-4 h-4 text-gray-600 ml-auto flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed line-clamp-3">{tweet.text}</p>
                <div className="flex items-center gap-5 mt-3 pt-3 border-t border-white/[0.06]">
                  <span className="flex items-center gap-1.5 text-gray-600 text-[10px]">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                    {tweet.likes}
                  </span>
                  <span className="flex items-center gap-1.5 text-gray-600 text-[10px]">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                    {tweet.retweets}
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center mt-5 sm:hidden">
            <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="inline-flex px-5 py-2.5 rounded-full bg-white text-black text-xs font-bold">
              Follow on X
            </a>
          </div>
        </div>

        {/* ── Latest from Facebook (dynamic via API) ── */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              {facebookData.page.localProfileImage ? (
                <Image
                  src={facebookData.page.localProfileImage}
                  alt="@BYRBJP"
                  width={44}
                  height={44}
                  className="w-11 h-11 rounded-full object-cover border-2 border-gray-800"
                />
              ) : (
                <div className="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </div>
              )}
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="text-sm font-bold text-white">B Y Raghavendra</p>
                  <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                </div>
                <p className="text-[10px] text-gray-500">
                  facebook.com/BYRBJP &middot; {fbFollowers} followers
                  {fetchDate && facebookData.posts.length > 0 && (
                    <span className="ml-1 text-green-500">&middot; Updated {fetchDate}</span>
                  )}
                </p>
              </div>
            </div>
            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex px-5 py-2 rounded-full bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors"
            >
              Like Page
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {fbPosts.map((post, i) => (
              <a
                key={i}
                href={post.postUrl || socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-white/[0.04] border border-white/[0.06] rounded-xl overflow-hidden hover:bg-white/[0.07] hover:border-white/[0.12] transition-all"
              >
                {post.image && (
                  <div className="relative aspect-[2/1] overflow-hidden">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white flex-shrink-0">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    </div>
                    <span className="text-[10px] text-gray-500">{post.date}</span>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed line-clamp-2">{post.text}</p>
                  <div className="flex items-center gap-5 mt-3 pt-3 border-t border-white/[0.06]">
                    <span className="flex items-center gap-1.5 text-gray-600 text-[10px]">
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M2 21h1V6H2v15zm18-10.8c0-.9-.7-1.2-1.5-1.2h-5.6l.8-4.6c.1-.4-.1-.8-.5-1-.4-.1-.8.1-1 .5L8 12v9h10.1c.6 0 1.2-.4 1.4-1l2.4-7.4c.1-.2.1-.4.1-.6v-1.8z"/></svg>
                      {formatLikes(post.likes)}
                    </span>
                    <span className="flex items-center gap-1.5 text-gray-600 text-[10px]">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg>
                      {post.shares}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center mt-5 sm:hidden">
            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex px-5 py-2.5 rounded-full bg-blue-600 text-white text-xs font-bold">
              Like Page
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
