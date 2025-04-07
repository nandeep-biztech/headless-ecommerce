"use client";

import { WebSite, WithContext } from "schema-dts";
import { WidgetAPI } from "headless-api-wrapper-types";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useEffect, useMemo } from "react";

const SiteLinksSearchboxSchema = ({
  storeDetails,
  searchPath,
}: {
  storeDetails: WidgetAPI.StoreDetail;
  searchPath: string;
}) => {
  const { storeURL } = useLocalization();

  const jsonLd = useMemo<WithContext<WebSite>>(
    () => ({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: storeDetails.storeName,
      url: storeURL,
      potentialAction: {
        "@type": "SearchAction",
        target: `${storeURL}${searchPath}?searchText={search_term_string}`,
        query: "required name=search_term_string",
      },
    }),
    [storeDetails, storeURL, searchPath]
  );

  useEffect(() => {
    if (!storeDetails) return;

    const scriptId = "siteLinks-searchbox-schema";
    let script = document.getElementById(scriptId) as HTMLScriptElement;

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(jsonLd);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [jsonLd, storeDetails]);

  return null;
};

export default SiteLinksSearchboxSchema;
