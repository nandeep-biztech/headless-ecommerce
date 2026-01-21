import { useLocalization } from "@/contexts/LocalizationContext";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export const useSEODetails = () => {
  const pathname = usePathname();
  const { localization } = useLocalization();

  useEffect(() => {
    if (!pathname) return;
    setSEODetails({
      metaTitle: localization.general.loading,
    });
  }, [pathname, localization.general.loading]);

  const setSEODetails = ({
    metaTitle,
    metaDescription,
    metaKeywords,
    robots,
  }: {
    metaTitle: string;
    metaDescription?: string;
    metaKeywords?: string;
    robots?: string;
  }) => {
    // Only manipulate DOM if we're in browser environment
    if (typeof window === "undefined") return;

    document.title = metaTitle;

    // Update description meta tag
    const descriptionTag =
      (document.querySelector('meta[name="description"]') as HTMLMetaElement) ||
      document.createElement("meta");
    descriptionTag.name = "description";
    descriptionTag.content = metaDescription ?? "";
    if (!descriptionTag.parentNode) document.head.appendChild(descriptionTag);

    // Update keywords meta tag
    const keywordsTag =
      (document.querySelector('meta[name="keywords"]') as HTMLMetaElement) ||
      document.createElement("meta");
    keywordsTag.name = "keywords";
    keywordsTag.content = metaKeywords ?? "";
    if (!keywordsTag.parentNode) document.head.appendChild(keywordsTag);

    // Update robots meta tag
    if (robots !== undefined) {
      const robotsTag =
        (document.querySelector('meta[name="robots"]') as HTMLMetaElement) ||
        document.createElement("meta");
      robotsTag.name = "robots";
      robotsTag.content = robots;
      if (!robotsTag.parentNode) document.head.appendChild(robotsTag);
    }
  };

  return { setSEODetails };
};
