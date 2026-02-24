export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: string;
  stats?: string;
}

export const achievements: Achievement[] = [
  {
    id: "1",
    title: "Shivamogga-Shikaripura Railway Line",
    description:
      "Advocated and secured approval for the Shivamogga-Shikaripura greenfield railway line, connecting rural areas to major towns and boosting regional connectivity.",
    category: "Infrastructure",
    stats: "New Railway Line",
  },
  {
    id: "2",
    title: "National Highway Expansion",
    description:
      "Successfully pushed for the expansion and improvement of National Highway stretches passing through Shimoga constituency, reducing travel time significantly.",
    category: "Infrastructure",
    stats: "Multi-lane Upgrade",
  },
  {
    id: "3",
    title: "Healthcare Infrastructure Development",
    description:
      "Championed the establishment and upgradation of healthcare facilities across Shimoga, including implementation of Ayushman Bharat and PM Swasthya Suraksha Yojana.",
    category: "Healthcare",
    stats: "Multiple Hospitals Upgraded",
  },
  {
    id: "4",
    title: "Education & Skill Development",
    description:
      "As Managing Trustee of PES Institute of Technology and Management, Shimoga, contributed to quality higher education. Supported skill development centres across the constituency.",
    category: "Education",
  },
  {
    id: "5",
    title: "Pradhan Mantri Awas Yojana Implementation",
    description:
      "Ensured effective implementation of the housing scheme in Shimoga, providing affordable housing to thousands of beneficiaries.",
    category: "Welfare",
    stats: "Thousands of Houses",
  },
  {
    id: "6",
    title: "Agricultural Support & Irrigation",
    description:
      "Raised critical questions in Parliament regarding agricultural policies and worked towards improving irrigation infrastructure in the Malnad region.",
    category: "Agriculture",
    stats: "220+ Questions on Agriculture",
  },
  {
    id: "7",
    title: "Swachh Bharat Mission Progress",
    description:
      "Led cleanliness drives and ensured effective implementation of the Swachh Bharat Mission across all 8 assembly segments of Shimoga.",
    category: "Welfare",
  },
  {
    id: "8",
    title: "Digital Connectivity",
    description:
      "Pushed for enhanced digital infrastructure, mobile connectivity, and broadband penetration in remote areas of the Malnad region.",
    category: "Infrastructure",
    stats: "Rural Connectivity",
  },
  {
    id: "9",
    title: "Jal Jeevan Mission",
    description:
      "Ensured progress under the Jal Jeevan Mission to provide clean drinking water through household tap connections across Shimoga constituency.",
    category: "Welfare",
    stats: "Tap Water to Every Home",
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
