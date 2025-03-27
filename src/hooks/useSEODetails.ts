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
  }: {
    metaTitle: string;
    metaDescription?: string;
    metaKeywords?: string;
  }) => {
    document.title = metaTitle;

    ["description", "keywords"].forEach((name, i) => {
      const metaTag =
        (document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement) ||
        document.createElement("meta");

      metaTag.name = name;
      metaTag.content = i === 0 ? metaDescription ?? "" : metaKeywords ?? "";

      if (!metaTag.parentNode) document.head.appendChild(metaTag);
    });
  };

  return { setSEODetails };
};
