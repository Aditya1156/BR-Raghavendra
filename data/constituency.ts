export interface AssemblySegment {
  name: string;
  name_kn: string;
  description: string;
  description_kn: string;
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
  highlights_kn: [
    "ಮಲೆನಾಡಿನ ಹೆಬ್ಬಾಗಿಲು",
    "ಜೋಗ ಜಲಪಾತದ ನೆಲೆ - ಭಾರತದ ಎರಡನೇ ಅತ್ಯಧಿಕ ಜಿಗಿತ ಜಲಪಾತ",
    "ಜೀವವೈವಿಧ್ಯ ಮತ್ತು ಪಶ್ಚಿಮ ಘಟ್ಟಗಳ ಪರಂಪರೆಯಲ್ಲಿ ಶ್ರೀಮಂತ",
    "ಪ್ರಮುಖ ಕೃಷಿ ಮತ್ತು ಅಡಿಕೆ ಉತ್ಪಾದನಾ ಕೇಂದ್ರ",
    "ಕೆಳದಿ ನಾಯಕ ರಾಜವಂಶದೊಂದಿಗೆ ಐತಿಹಾಸಿಕ ಮಹತ್ವ",
  ],
};

export const assemblySegments: AssemblySegment[] = [
  {
    name: "Shimoga",
    name_kn: "ಶಿವಮೊಗ್ಗ",
    description: "The district headquarters and urban centre, known for education institutions and commercial activity.",
    description_kn: "ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಗಳು ಮತ್ತು ವಾಣಿಜ್ಯ ಚಟುವಟಿಕೆಗೆ ಹೆಸರುವಾಸಿಯಾದ ಜಿಲ್ಲಾ ಕೇಂದ್ರ ಮತ್ತು ನಗರ ಕೇಂದ್ರ.",
  },
  {
    name: "Shimoga Rural (SC)",
    name_kn: "ಶಿವಮೊಗ್ಗ ಗ್ರಾಮಾಂತರ (ಪ.ಜಾ.)",
    description: "Surrounding rural areas of Shimoga city with agriculture as the primary occupation.",
    description_kn: "ಕೃಷಿ ಪ್ರಧಾನ ಉದ್ಯೋಗವಾಗಿರುವ ಶಿವಮೊಗ್ಗ ನಗರದ ಸುತ್ತಮುತ್ತಲಿನ ಗ್ರಾಮೀಣ ಪ್ರದೇಶಗಳು.",
  },
  {
    name: "Bhadravati",
    name_kn: "ಭದ್ರಾವತಿ",
    description: "An industrial town known for its iron and steel works, paper mills, and manufacturing sector.",
    description_kn: "ಕಬ್ಬಿಣ ಮತ್ತು ಉಕ್ಕಿನ ಕಾರ್ಖಾನೆಗಳು, ಕಾಗದ ಮಿಲ್‌ಗಳು ಮತ್ತು ಉತ್ಪಾದನಾ ವಲಯಕ್ಕೆ ಹೆಸರುವಾಸಿಯಾದ ಕೈಗಾರಿಕಾ ಪಟ್ಟಣ.",
  },
  {
    name: "Tirthahalli",
    name_kn: "ತೀರ್ಥಹಳ್ಳಿ",
    description: "A scenic taluk in the Malnad region, known for areca nut plantations and the Tunga river.",
    description_kn: "ಅಡಿಕೆ ತೋಟಗಳು ಮತ್ತು ತುಂಗಾ ನದಿಗೆ ಹೆಸರುವಾಸಿಯಾದ ಮಲೆನಾಡಿನ ಸುಂದರ ತಾಲೂಕು.",
  },
  {
    name: "Shikaripura",
    name_kn: "ಶಿಕಾರಿಪುರ",
    description: "Historically significant area with temples and archaeological sites, an agricultural hub.",
    description_kn: "ದೇವಸ್ಥಾನಗಳು ಮತ್ತು ಪುರಾತತ್ವ ಸ್ಥಳಗಳೊಂದಿಗೆ ಐತಿಹಾಸಿಕ ಮಹತ್ವದ ಪ್ರದೇಶ, ಕೃಷಿ ಕೇಂದ್ರ.",
  },
  {
    name: "Soraba",
    name_kn: "ಸೊರಬ",
    description: "A taluk known for its agricultural activities, coconut and areca nut cultivation.",
    description_kn: "ಕೃಷಿ ಚಟುವಟಿಕೆಗಳು, ತೆಂಗಿನಕಾಯಿ ಮತ್ತು ಅಡಿಕೆ ಕೃಷಿಗೆ ಹೆಸರುವಾಸಿಯಾದ ತಾಲೂಕು.",
  },
  {
    name: "Sagar",
    name_kn: "ಸಾಗರ",
    description: "Home to the famous Jog Falls, Ikkeri Fort, and Keladi historical sites. Major tourist destination.",
    description_kn: "ಪ್ರಸಿದ್ಧ ಜೋಗ ಜಲಪಾತ, ಇಕ್ಕೇರಿ ಕೋಟೆ ಮತ್ತು ಕೆಳದಿ ಐತಿಹಾಸಿಕ ಸ್ಥಳಗಳ ನೆಲೆ. ಪ್ರಮುಖ ಪ್ರವಾಸಿ ತಾಣ.",
  },
  {
    name: "Hosanagara",
    name_kn: "ಹೊಸನಗರ",
    description: "Known for the Ramachandrapura Math and lush greenery of the Western Ghats.",
    description_kn: "ರಾಮಚಂದ್ರಪುರ ಮಠ ಮತ್ತು ಪಶ್ಚಿಮ ಘಟ್ಟಗಳ ಹಸಿರು ಸೌಂದರ್ಯಕ್ಕೆ ಹೆಸರುವಾಸಿ.",
  },
];
