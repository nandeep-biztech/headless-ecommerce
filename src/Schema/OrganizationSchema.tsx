"use client";

import { Organization, PostalAddress, WithContext } from "schema-dts";
import Script from "next/script";
import { WidgetAPI } from "headless-api-wrapper-types";
import { useLocalization } from "@/contexts/LocalizationContext";
interface OrganizationSchemaProps {
  storeDetail: WidgetAPI.StoreDetail;
  socialProfiles?: string[];
}

const OrganizationSchema: React.FC<OrganizationSchemaProps> = ({
  storeDetail,
  socialProfiles = [],
}) => {
  const { storeURL } = useLocalization();
  if (!storeDetail) return null;

  const jsonLd: WithContext<Organization> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: storeDetail.storeName,
    url: storeURL,
    logo: storeDetail.logo.image,
    email: storeDetail.contactInfo.email,
    telephone: storeDetail.contactInfo.number,
    sameAs: socialProfiles,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${storeDetail.streetLine1}, ${
        storeDetail.streetLine2 ?? ""
      }`.trim(),
      addressLocality: storeDetail.city,
      addressCountry: storeDetail.countryId,
      postalCode: storeDetail.postcode,
    } as PostalAddress,
  };

  return (
    <Script
      id="organization-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

export default OrganizationSchema;
