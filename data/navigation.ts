export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Achievements", href: "/achievements" },
  { label: "Constituency", href: "/constituency" },
  { label: "Media", href: "/media" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks = {
  twitter: "https://x.com/BYRBJP",
  facebook: "https://www.facebook.com/BYRBJP",
  youtube: "https://www.youtube.com/@bjp",
  instagram: "https://www.instagram.com/byrbjp",
};
