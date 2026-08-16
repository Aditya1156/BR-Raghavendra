export interface NavLink {
  key: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { key: "nav.home", href: "/" },
  { key: "nav.about", href: "/about" },
  { key: "nav.achievements", href: "/achievements" },
  { key: "nav.constituency", href: "/constituency" },
  { key: "nav.media", href: "/media" },
  { key: "nav.contact", href: "/contact" },
];

export const socialLinks = {
  twitter: "https://x.com/BYRBJP",
  facebook: "https://www.facebook.com/BYRBJP",
  youtube: "https://www.youtube.com/@BYRaghavendraBJP",
  instagram: "https://www.instagram.com/byrbjp",
};
