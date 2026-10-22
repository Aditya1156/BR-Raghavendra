export interface AssemblySegment {
  name: string;
  description: string;
}

export const constituencyInfo = {
  name: "Shimoga",
  district: "Shivamogga",
  state: "Karnataka",
  region: "Malnad (Western Ghats)",
  currentMP: "Shri B. Y. Raghavendra",
  party: "Bharatiya Janata Party",
  totalSegments: 8,
  highlights: [
    "Gateway to the Malnad Region",
    "Home to Jog Falls - India's second highest plunge waterfall",
    "Rich in biodiversity and Western Ghats heritage",
    "Major agricultural and areca nut production hub",
    "Historical significance with Keladi Nayaka dynasty",
  ],
};

export const assemblySegments: AssemblySegment[] = [
  {
    name: "Shimoga",
    description: "The district headquarters and urban centre, known for education institutions and commercial activity.",
  },
  {
    name: "Shimoga Rural (SC)",
    description: "Surrounding rural areas of Shimoga city with agriculture as the primary occupation.",
  },
  {
    name: "Bhadravati",
    description: "An industrial town known for its iron and steel works, paper mills, and manufacturing sector.",
  },
  {
    name: "Tirthahalli",
    description: "A scenic taluk in the Malnad region, known for areca nut plantations and the Tunga river.",
  },
  {
    name: "Shikaripura",
    description: "Historically significant area with temples and archaeological sites, an agricultural hub.",
  },
  {
    name: "Soraba",
    description: "A taluk known for its agricultural activities, coconut and areca nut cultivation.",
  },
  {
    name: "Sagar",
    description: "Home to the famous Jog Falls, Ikkeri Fort, and Keladi historical sites. Major tourist destination.",
  },
  {
    name: "Byndoor",
    description: "A coastal segment in Udupi district, home to the Kollur Mookambika Temple and Maravanthe beach where the Western Ghats meet the Arabian Sea.",
  },
];
