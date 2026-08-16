export interface Stat {
  number: number;
  suffix: string;
  label: string;
}

export const homeStats: Stat[] = [
  { number: 4, suffix: "", label: "Times Elected MP" },
  { number: 220, suffix: "+", label: "Parliamentary Questions" },
  { number: 15, suffix: "+", label: "Years of Service" },
  { number: 8, suffix: "", label: "Assembly Segments" },
];

export const achievementStats: Stat[] = [
  { number: 500, suffix: "+", label: "Crores in Development" },
  { number: 220, suffix: "+", label: "Questions Raised" },
  { number: 17, suffix: "", label: "Debates Participated" },
  { number: 243000, suffix: "+", label: "Victory Margin (2024)" },
];
