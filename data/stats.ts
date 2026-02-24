export interface Stat {
  number: number;
  suffix: string;
  label: string;
  label_kn: string;
}

export const homeStats: Stat[] = [
  { number: 4, suffix: "", label: "Times Elected MP", label_kn: "ಬಾರಿ ಸಂಸದರಾಗಿ ಆಯ್ಕೆ" },
  { number: 220, suffix: "+", label: "Parliamentary Questions", label_kn: "ಸಂಸದೀಯ ಪ್ರಶ್ನೆಗಳು" },
  { number: 15, suffix: "+", label: "Years of Service", label_kn: "ವರ್ಷಗಳ ಸೇವೆ" },
  { number: 8, suffix: "", label: "Assembly Segments", label_kn: "ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳು" },
];

export const achievementStats: Stat[] = [
  { number: 500, suffix: "+", label: "Crores in Development", label_kn: "ಕೋಟಿ ಅಭಿವೃದ್ಧಿ" },
  { number: 220, suffix: "+", label: "Questions Raised", label_kn: "ಪ್ರಶ್ನೆಗಳು ಎತ್ತಿದ್ದು" },
  { number: 17, suffix: "", label: "Debates Participated", label_kn: "ಚರ್ಚೆಗಳಲ್ಲಿ ಭಾಗವಹಿಸಿದ್ದು" },
  { number: 243000, suffix: "+", label: "Victory Margin (2024)", label_kn: "ಗೆಲುವಿನ ಅಂತರ (2024)" },
];
