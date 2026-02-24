import { img } from "./images";

export interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

export const galleryImages: GalleryImage[] = [
  {
    src: img.gallery1,
    alt: "B. Y. Raghavendra in Parliament Session",
    category: "Parliament",
  },
  {
    src: img.gallery2,
    alt: "Visiting constituency and meeting people",
    category: "Constituency",
  },
  {
    src: img.gallery3,
    alt: "Inaugurating development project in Shimoga",
    category: "Events",
  },
  {
    src: img.gallery4,
    alt: "Addressing public meeting in Shimoga",
    category: "Events",
  },
  {
    src: img.gallery5,
    alt: "Interacting with youth and students",
    category: "Public Programs",
  },
  {
    src: img.gallery6,
    alt: "Inspecting railway project progress",
    category: "Constituency",
  },
  {
    src: img.gallery7,
    alt: "Attending cultural event in Shivamogga",
    category: "Events",
  },
  {
    src: img.gallery8,
    alt: "Health camp organized for constituency",
    category: "Public Programs",
  },
  {
    src: img.gallery9,
    alt: "B. Y. Raghavendra at public event",
    category: "Events",
  },
  {
    src: img.gallery10,
    alt: "Meeting with constituents in Shimoga",
    category: "Constituency",
  },
  {
    src: img.gallery11,
    alt: "Parliamentary session participation",
    category: "Parliament",
  },
  {
    src: img.gallery12,
    alt: "Community program in constituency",
    category: "Public Programs",
  },
  {
    src: img.gallery13,
    alt: "Development work inauguration",
    category: "Events",
  },
  {
    src: img.gallery14,
    alt: "Constituency visit and inspection",
    category: "Constituency",
  },
  {
    src: img.gallery15,
    alt: "Public interaction program",
    category: "Public Programs",
  },
  {
    src: img.gallery16,
    alt: "B. Y. Raghavendra at constituency event",
    category: "Events",
  },
];

export const galleryCategories = [
  "All",
  "Events",
  "Constituency",
  "Parliament",
  "Public Programs",
];
