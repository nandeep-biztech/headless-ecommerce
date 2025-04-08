"use client";

import { Organization, PostalAddress, WithContext } from "schema-dts";
import { WidgetAPI } from "headless-api-wrapper-types";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useEffect, useMemo } from "react";
import { createJsonLdScript } from "./helper";

interface OrganizationSchemaProps {
  storeDetail: WidgetAPI.StoreDetail;
  socialProfiles?: string[];
}

const OrganizationSchema: React.FC<OrganizationSchemaProps> = ({
  storeDetail,
  socialProfiles = [],
}) => {
  const { storeURL } = useLocalization();
  const jsonLd = useMemo<WithContext<Organization>>(
    () => ({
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
    }),
    [storeDetail, storeURL, socialProfiles]
  );

  useEffect(() => {
    if (!storeDetail) return;

    return createJsonLdScript("organization-schema", jsonLd);
  }, [jsonLd, storeDetail]);

  return null;
};

export default OrganizationSchema;
