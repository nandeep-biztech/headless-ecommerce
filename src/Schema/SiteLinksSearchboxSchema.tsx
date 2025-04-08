"use client";

import { WebSite, WithContext } from "schema-dts";
import { WidgetAPI } from "headless-api-wrapper-types";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useEffect, useMemo } from "react";
import { createJsonLdScript } from "./helper";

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

    return createJsonLdScript("siteLinks-searchbox-schema", jsonLd);
  }, [jsonLd, storeDetails]);

  return null;
};

export default SiteLinksSearchboxSchema;
