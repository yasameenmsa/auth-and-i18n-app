export const i18n = {
  defaultLocale: "en",
  locales: ["en", "ar", "fr"],
} as const;

export type Locale = (typeof i18n)["locales"][number];

// This is a simple dictionary mapping for our translations
export const dictionaries = {
  en: {
    home: {
      title: "Welcome to Next.js",
      description: "Get started by editing src/app/[lang]/page.tsx",
      deploy: "Deploy now",
      readDocs: "Read our docs",
      learn: "Learn",
      examples: "Examples",
      goToNextjs: "Go to nextjs.org",
    },
  },
  ar: {
    home: {
      title: "مرحبا بكم في Next.js",
      description: "ابدأ بالتعديل على src/app/[lang]/page.tsx",
      deploy: "نشر الآن",
      readDocs: "اقرأ وثائقنا",
      learn: "تعلم",
      examples: "أمثلة",
      goToNextjs: "اذهب إلى nextjs.org",
    },
  },
  fr: {
    home: {
      title: "Bienvenue sur Next.js",
      description: "Commencez par éditer src/app/[lang]/page.tsx",
      deploy: "Déployer maintenant",
      readDocs: "Lire notre documentation",
      learn: "Apprendre",
      examples: "Exemples",
      goToNextjs: "Aller sur nextjs.org",
    },
  },
} as const;
