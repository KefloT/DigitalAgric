export type Language = 'English' | 'Swahili' | 'Luganda' | 'Kinyarwanda';

export const LANGUAGES: { code: string; name: Language }[] = [
  { code: 'en', name: 'English' },
  { code: 'sw', name: 'Swahili' },
  { code: 'lg', name: 'Luganda' },
  { code: 'rw', name: 'Kinyarwanda' },
];

export const TRANSLATIONS = {
  English: {
    welcome: "Welcome to Keflo AI",
    tagline: "Your digital agricultural advisor",
    diagnose: "Diagnose Crop",
    weather: "Planting Advice",
    myFarm: "My Farm",
    language: "Language",
    takePhoto: "Take Photo",
    analyzing: "Analyzing crop...",
    results: "Diagnosis Results",
    back: "Back",
    location: "Getting location...",
  },
  Swahili: {
    welcome: "Karibu Keflo AI",
    tagline: "Mshauri wako wa kilimo kidijitali",
    diagnose: "Gundua Ugonjwa",
    weather: "Ushauri wa Kupanda",
    myFarm: "Shamba Langu",
    language: "Lugha",
    takePhoto: "Piga Picha",
    analyzing: "Tunachambua mmea...",
    results: "Matokeo ya Uchunguzi",
    back: "Rudi",
    location: "Tunatafuta mahali...",
  },
  Luganda: {
    welcome: "Tukusanyukidde mu Keflo AI",
    tagline: "Omuwabuzi wo ow'ebyobulimi",
    diagnose: "Kebera Ekirime",
    weather: "Okusimba",
    myFarm: "Ffaamu Yange",
    language: "Olulimi",
    takePhoto: "Kuba Ekifaananyi",
    analyzing: "Tukebere ekirime...",
    results: "Ebivudde mu kukebere",
    back: "Ddayo",
    location: "Tufuna weoli...",
  },
  Kinyarwanda: {
    welcome: "Murakaza neza kuri Keflo AI",
    tagline: "Umujyanama wawe mu buhinzi",
    diagnose: "Suzuma Igihingwa",
    weather: "Inama zo Guhinga",
    myFarm: "Umurima Wanjye",
    language: "Ururimi",
    takePhoto: "Fata Ifoto",
    analyzing: "Turimo gusuzuma...",
    results: "Ibyavuye mu isuzuma",
    back: "Subira inyuma",
    location: "Turimo gushaka aho uherereye...",
  }
};
