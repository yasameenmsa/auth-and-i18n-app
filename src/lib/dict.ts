export const dictionaries = {
  en: () => import("../dictionaries/en.json"),
  ar: () => import("../dictionaries/ar.json"),
  fr: () => import("../dictionaries/fr.json"),
} as const;

export type Locale = keyof typeof dictionaries;
