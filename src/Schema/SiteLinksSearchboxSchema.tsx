"use client";

import { WebSite, WithContext } from "schema-dts";
import Script from "next/script";
import { WidgetAPI } from "headless-api-wrapper-types";
import { useLocalization } from "@/contexts/LocalizationContext";

const SiteLinksSearchboxSchema = ({
  storeDetails,
  searchPath,
}: {
  storeDetails: WidgetAPI.StoreDetail;
  searchPath: string;
}) => {
  const { storeURL } = useLocalization();

  const jsonLd: WithContext<WebSite> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: storeDetails.storeName,
    url: storeURL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${storeURL}${searchPath}?searchText={search_term_string}`,
      query: "required name=search_term_string",
    },
  };

  return (
    <Script
      id="siteLinks-searchbox-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};
export default SiteLinksSearchboxSchema;
