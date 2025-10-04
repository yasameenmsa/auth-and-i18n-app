"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Don't render on server to prevent hydration mismatch
  if (!isMounted) {
    return <div className="flex gap-4 p-4"></div>;
  }

  // Handle case where pathname is null or undefined
  if (!pathname) {
    return <div className="flex gap-4 p-4"></div>;
  }

  const pathSegments = pathname
    .split("/")
    .filter((segment) => segment.length > 0);
  const currentLang = pathSegments[0] || "en";

  // Remove the current language from the pathname
  const pathWithoutLang = pathname.replace(/^\/[^\/]+/, "") || "/";

  const languages = [
    { code: "en", name: "English" },
    { code: "ar", name: "العربية" },
    { code: "fr", name: "Français" },
  ];

  return (
    <div className="flex gap-4 p-4">
      {languages.map((lang) => (
        <Link
          key={lang.code}
          href={`/${lang.code}${pathWithoutLang}`}
          className={`px-3 py-1 rounded ${
            currentLang === lang.code
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-800"
          }`}
        >
          {lang.name}
        </Link>
      ))}
    </div>
  );
}
