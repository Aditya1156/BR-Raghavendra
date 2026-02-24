import { img } from "./images";

export interface GalleryImage {
  src: string;
  alt: string;
  alt_kn: string;
  category: string;
  category_kn: string;
}

export const galleryImages: GalleryImage[] = [
  { src: img.gallery1, alt: "B. Y. Raghavendra in Parliament Session", alt_kn: "ಸಂಸತ್ ಅಧಿವೇಶನದಲ್ಲಿ ಬಿ. ವೈ. ರಾಘವೇಂದ್ರ", category: "Parliament", category_kn: "ಸಂಸತ್ತು" },
  { src: img.gallery2, alt: "Visiting constituency and meeting people", alt_kn: "ಕ್ಷೇತ್ರ ಭೇಟಿ ಮತ್ತು ಜನರನ್ನು ಭೇಟಿ", category: "Constituency", category_kn: "ಕ್ಷೇತ್ರ" },
  { src: img.gallery3, alt: "Inaugurating development project in Shimoga", alt_kn: "ಶಿವಮೊಗ್ಗದಲ್ಲಿ ಅಭಿವೃದ್ಧಿ ಯೋಜನೆ ಉದ್ಘಾಟನೆ", category: "Events", category_kn: "ಕಾರ್ಯಕ್ರಮಗಳು" },
  { src: img.gallery4, alt: "Addressing public meeting in Shimoga", alt_kn: "ಶಿವಮೊಗ್ಗದಲ್ಲಿ ಸಾರ್ವಜನಿಕ ಸಭೆಯಲ್ಲಿ ಭಾಷಣ", category: "Events", category_kn: "ಕಾರ್ಯಕ್ರಮಗಳು" },
  { src: img.gallery5, alt: "Interacting with youth and students", alt_kn: "ಯುವಜನರು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಗಳೊಂದಿಗೆ ಸಂವಾದ", category: "Public Programs", category_kn: "ಸಾರ್ವಜನಿಕ ಕಾರ್ಯಕ್ರಮಗಳು" },
  { src: img.gallery6, alt: "Inspecting railway project progress", alt_kn: "ರೈಲ್ವೇ ಯೋಜನೆಯ ಪ್ರಗತಿ ಪರಿಶೀಲನೆ", category: "Constituency", category_kn: "ಕ್ಷೇತ್ರ" },
  { src: img.gallery7, alt: "Attending cultural event in Shivamogga", alt_kn: "ಶಿವಮೊಗ್ಗದಲ್ಲಿ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮದಲ್ಲಿ ಭಾಗವಹಿಸುವಿಕೆ", category: "Events", category_kn: "ಕಾರ್ಯಕ್ರಮಗಳು" },
  { src: img.gallery8, alt: "Health camp organized for constituency", alt_kn: "ಕ್ಷೇತ್ರಕ್ಕಾಗಿ ಆರೋಗ್ಯ ಶಿಬಿರ ಆಯೋಜನೆ", category: "Public Programs", category_kn: "ಸಾರ್ವಜನಿಕ ಕಾರ್ಯಕ್ರಮಗಳು" },
  { src: img.gallery9, alt: "B. Y. Raghavendra at public event", alt_kn: "ಸಾರ್ವಜನಿಕ ಕಾರ್ಯಕ್ರಮದಲ್ಲಿ ಬಿ. ವೈ. ರಾಘವೇಂದ್ರ", category: "Events", category_kn: "ಕಾರ್ಯಕ್ರಮಗಳು" },
  { src: img.gallery10, alt: "Meeting with constituents in Shimoga", alt_kn: "ಶಿವಮೊಗ್ಗದಲ್ಲಿ ಕ್ಷೇತ್ರದ ಜನರೊಂದಿಗೆ ಸಭೆ", category: "Constituency", category_kn: "ಕ್ಷೇತ್ರ" },
  { src: img.gallery11, alt: "Parliamentary session participation", alt_kn: "ಸಂಸದೀಯ ಅಧಿವೇಶನದಲ್ಲಿ ಭಾಗವಹಿಸುವಿಕೆ", category: "Parliament", category_kn: "ಸಂಸತ್ತು" },
  { src: img.gallery12, alt: "Community program in constituency", alt_kn: "ಕ್ಷೇತ್ರದಲ್ಲಿ ಸಮುದಾಯ ಕಾರ್ಯಕ್ರಮ", category: "Public Programs", category_kn: "ಸಾರ್ವಜನಿಕ ಕಾರ್ಯಕ್ರಮಗಳು" },
  { src: img.gallery13, alt: "Development work inauguration", alt_kn: "ಅಭಿವೃದ್ಧಿ ಕಾರ್ಯ ಉದ್ಘಾಟನೆ", category: "Events", category_kn: "ಕಾರ್ಯಕ್ರಮಗಳು" },
  { src: img.gallery14, alt: "Constituency visit and inspection", alt_kn: "ಕ್ಷೇತ್ರ ಭೇಟಿ ಮತ್ತು ಪರಿಶೀಲನೆ", category: "Constituency", category_kn: "ಕ್ಷೇತ್ರ" },
  { src: img.gallery15, alt: "Public interaction program", alt_kn: "ಸಾರ್ವಜನಿಕ ಸಂವಾದ ಕಾರ್ಯಕ್ರಮ", category: "Public Programs", category_kn: "ಸಾರ್ವಜನಿಕ ಕಾರ್ಯಕ್ರಮಗಳು" },
  { src: img.gallery16, alt: "B. Y. Raghavendra at constituency event", alt_kn: "ಕ್ಷೇತ್ರ ಕಾರ್ಯಕ್ರಮದಲ್ಲಿ ಬಿ. ವೈ. ರಾಘವೇಂದ್ರ", category: "Events", category_kn: "ಕಾರ್ಯಕ್ರಮಗಳು" },
];

export const galleryCategories = [
  "All",
  "Events",
  "Constituency",
  "Parliament",
  "Public Programs",
];

export const galleryCategories_kn: Record<string, string> = {
  "All": "ಎಲ್ಲಾ",
  "Events": "ಕಾರ್ಯಕ್ರಮಗಳು",
  "Constituency": "ಕ್ಷೇತ್ರ",
  "Parliament": "ಸಂಸತ್ತು",
  "Public Programs": "ಸಾರ್ವಜನಿಕ ಕಾರ್ಯಕ್ರಮಗಳು",
};
