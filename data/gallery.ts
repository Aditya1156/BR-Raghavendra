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
];

export const galleryCategories = [
  "All",
  "Events",
  "Constituency",
  "Parliament",
  "Public Programs",
];
