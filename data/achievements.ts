export interface Achievement {
  id: string;
  title: string;
  title_kn: string;
  description: string;
  description_kn: string;
  category: string;
  category_kn: string;
  stats?: string;
  stats_kn?: string;
}

export const achievements: Achievement[] = [
  {
    id: "1",
    title: "Shivamogga-Shikaripura Railway Line",
    title_kn: "ಶಿವಮೊಗ್ಗ-ಶಿಕಾರಿಪುರ ರೈಲ್ವೇ ಲೈನ್",
    description: "Advocated and secured approval for the Shivamogga-Shikaripura greenfield railway line, connecting rural areas to major towns and boosting regional connectivity.",
    description_kn: "ಗ್ರಾಮೀಣ ಪ್ರದೇಶಗಳನ್ನು ಪ್ರಮುಖ ಪಟ್ಟಣಗಳಿಗೆ ಸಂಪರ್ಕಿಸಲು ಶಿವಮೊಗ್ಗ-ಶಿಕಾರಿಪುರ ಹೊಸ ರೈಲ್ವೇ ಲೈನ್‌ಗೆ ಅನುಮೋದನೆ ಪಡೆದರು.",
    category: "Infrastructure",
    category_kn: "ಮೂಲಸೌಕರ್ಯ",
    stats: "New Railway Line",
    stats_kn: "ಹೊಸ ರೈಲ್ವೇ ಲೈನ್",
  },
  {
    id: "2",
    title: "National Highway Expansion",
    title_kn: "ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿ ವಿಸ್ತರಣೆ",
    description: "Successfully pushed for the expansion and improvement of National Highway stretches passing through Shimoga constituency, reducing travel time significantly.",
    description_kn: "ಶಿವಮೊಗ್ಗ ಕ್ಷೇತ್ರದ ಮೂಲಕ ಹಾದುಹೋಗುವ ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿ ಭಾಗಗಳ ವಿಸ್ತರಣೆ ಮತ್ತು ಸುಧಾರಣೆಗಾಗಿ ಯಶಸ್ವಿಯಾಗಿ ಪ್ರಯತ್ನಿಸಿದರು.",
    category: "Infrastructure",
    category_kn: "ಮೂಲಸೌಕರ್ಯ",
    stats: "Multi-lane Upgrade",
    stats_kn: "ಬಹು-ಪಥ ಮೇಲ್ದರ್ಜೆ",
  },
  {
    id: "3",
    title: "Healthcare Infrastructure Development",
    title_kn: "ಆರೋಗ್ಯ ಮೂಲಸೌಕರ್ಯ ಅಭಿವೃದ್ಧಿ",
    description: "Championed the establishment and upgradation of healthcare facilities across Shimoga, including implementation of Ayushman Bharat and PM Swasthya Suraksha Yojana.",
    description_kn: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಮತ್ತು ಪಿಎಂ ಸ್ವಾಸ್ಥ್ಯ ಸುರಕ್ಷಾ ಯೋಜನೆ ಅನುಷ್ಠಾನ ಸೇರಿದಂತೆ ಶಿವಮೊಗ್ಗದಾದ್ಯಂತ ಆರೋಗ್ಯ ಸೌಲಭ್ಯಗಳ ಸ್ಥಾಪನೆ ಮತ್ತು ಮೇಲ್ದರ್ಜೆ.",
    category: "Healthcare",
    category_kn: "ಆರೋಗ್ಯ",
    stats: "Multiple Hospitals Upgraded",
    stats_kn: "ಹಲವಾರು ಆಸ್ಪತ್ರೆಗಳ ಮೇಲ್ದರ್ಜೆ",
  },
  {
    id: "4",
    title: "Education & Skill Development",
    title_kn: "ಶಿಕ್ಷಣ ಮತ್ತು ಕೌಶಲ ಅಭಿವೃದ್ಧಿ",
    description: "As Managing Trustee of PES Institute of Technology and Management, Shimoga, contributed to quality higher education. Supported skill development centres across the constituency.",
    description_kn: "ಪಿಇಎಸ್ ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ನಿರ್ವಹಣೆ ಸಂಸ್ಥೆಯ ವ್ಯವಸ್ಥಾಪಕ ಟ್ರಸ್ಟಿಯಾಗಿ ಗುಣಮಟ್ಟದ ಉನ್ನತ ಶಿಕ್ಷಣಕ್ಕೆ ಕೊಡುಗೆ. ಕ್ಷೇತ್ರದಾದ್ಯಂತ ಕೌಶಲ ಅಭಿವೃದ್ಧಿ ಕೇಂದ್ರಗಳಿಗೆ ಬೆಂಬಲ.",
    category: "Education",
    category_kn: "ಶಿಕ್ಷಣ",
  },
  {
    id: "5",
    title: "Pradhan Mantri Awas Yojana Implementation",
    title_kn: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ ಅನುಷ್ಠಾನ",
    description: "Ensured effective implementation of the housing scheme in Shimoga, providing affordable housing to thousands of beneficiaries.",
    description_kn: "ಶಿವಮೊಗ್ಗದಲ್ಲಿ ವಸತಿ ಯೋಜನೆಯ ಪರಿಣಾಮಕಾರಿ ಅನುಷ್ಠಾನವನ್ನು ಖಚಿತಪಡಿಸಿ, ಸಾವಿರಾರು ಫಲಾನುಭಿಗಳಿಗೆ ಕೈಗೆಟುಕುವ ವಸತಿ ಒದಗಿಸಿದರು.",
    category: "Welfare",
    category_kn: "ಕಲ್ಯಾಣ",
    stats: "Thousands of Houses",
    stats_kn: "ಸಾವಿರಾರು ಮನೆಗಳು",
  },
  {
    id: "6",
    title: "Agricultural Support & Irrigation",
    title_kn: "ಕೃಷಿ ಬೆಂಬಲ ಮತ್ತು ನೀರಾವರಿ",
    description: "Raised critical questions in Parliament regarding agricultural policies and worked towards improving irrigation infrastructure in the Malnad region.",
    description_kn: "ಕೃಷಿ ನೀತಿಗಳ ಕುರಿತು ಸಂಸತ್ತಿನಲ್ಲಿ ನಿರ್ಣಾಯಕ ಪ್ರಶ್ನೆಗಳನ್ನು ಎತ್ತಿ, ಮಲೆನಾಡು ಪ್ರದೇಶದಲ್ಲಿ ನೀರಾವರಿ ಮೂಲಸೌಕರ್ಯ ಸುಧಾರಣೆಗೆ ಶ್ರಮಿಸಿದರು.",
    category: "Agriculture",
    category_kn: "ಕೃಷಿ",
    stats: "220+ Questions on Agriculture",
    stats_kn: "ಕೃಷಿ ಕುರಿತು 220+ ಪ್ರಶ್ನೆಗಳು",
  },
  {
    id: "7",
    title: "Swachh Bharat Mission Progress",
    title_kn: "ಸ್ವಚ್ಛ ಭಾರತ ಮಿಷನ್ ಪ್ರಗತಿ",
    description: "Led cleanliness drives and ensured effective implementation of the Swachh Bharat Mission across all 8 assembly segments of Shimoga.",
    description_kn: "ಸ್ವಚ್ಛತಾ ಅಭಿಯಾನಗಳನ್ನು ಮುನ್ನಡೆಸಿ, ಶಿವಮೊಗ್ಗದ ಎಲ್ಲಾ 8 ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಸ್ವಚ್ಛ ಭಾರತ ಮಿಷನ್‌ನ ಪರಿಣಾಮಕಾರಿ ಅನುಷ್ಠಾನವನ್ನು ಖಚಿತಪಡಿಸಿದರು.",
    category: "Welfare",
    category_kn: "ಕಲ್ಯಾಣ",
  },
  {
    id: "8",
    title: "Digital Connectivity",
    title_kn: "ಡಿಜಿಟಲ್ ಸಂಪರ್ಕ",
    description: "Pushed for enhanced digital infrastructure, mobile connectivity, and broadband penetration in remote areas of the Malnad region.",
    description_kn: "ಮಲೆನಾಡು ಪ್ರದೇಶದ ದೂರಸ್ಥ ಪ್ರದೇಶಗಳಲ್ಲಿ ಡಿಜಿಟಲ್ ಮೂಲಸೌಕರ್ಯ, ಮೊಬೈಲ್ ಸಂಪರ್ಕ ಮತ್ತು ಬ್ರಾಡ್‌ಬ್ಯಾಂಡ್ ವಿಸ್ತರಣೆಗಾಗಿ ಪ್ರಯತ್ನಿಸಿದರು.",
    category: "Infrastructure",
    category_kn: "ಮೂಲಸೌಕರ್ಯ",
    stats: "Rural Connectivity",
    stats_kn: "ಗ್ರಾಮೀಣ ಸಂಪರ್ಕ",
  },
  {
    id: "9",
    title: "Jal Jeevan Mission",
    title_kn: "ಜಲ ಜೀವನ ಮಿಷನ್",
    description: "Ensured progress under the Jal Jeevan Mission to provide clean drinking water through household tap connections across Shimoga constituency.",
    description_kn: "ಶಿವಮೊಗ್ಗ ಕ್ಷೇತ್ರದಾದ್ಯಂತ ಮನೆ ನಲ್ಲಿ ಸಂಪರ್ಕಗಳ ಮೂಲಕ ಶುದ್ಧ ಕುಡಿಯುವ ನೀರನ್ನು ಒದಗಿಸಲು ಜಲ ಜೀವನ ಮಿಷನ್ ಅಡಿಯಲ್ಲಿ ಪ್ರಗತಿ ಖಚಿತಪಡಿಸಿದರು.",
    category: "Welfare",
    category_kn: "ಕಲ್ಯಾಣ",
    stats: "Tap Water to Every Home",
    stats_kn: "ಪ್ರತಿ ಮನೆಗೆ ನಲ್ಲಿ ನೀರು",
  },
];

export const achievementCategories = [
  "All",
  "Infrastructure",
  "Healthcare",
  "Education",
  "Agriculture",
  "Welfare",
];

export const achievementCategories_kn: Record<string, string> = {
  "All": "ಎಲ್ಲಾ",
  "Infrastructure": "ಮೂಲಸೌಕರ್ಯ",
  "Healthcare": "ಆರೋಗ್ಯ",
  "Education": "ಶಿಕ್ಷಣ",
  "Agriculture": "ಕೃಷಿ",
  "Welfare": "ಕಲ್ಯಾಣ",
};
