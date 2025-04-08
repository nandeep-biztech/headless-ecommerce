import { BreadcrumbList, ListItem, WithContext } from "schema-dts";
import React, { useEffect, useMemo } from "react";
import { createJsonLdScript } from "./helper";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadCrumbSchemaProps {
  breadcrumbs: BreadcrumbItem[];
}

const BreadCrumbSchema: React.FC<BreadCrumbSchemaProps> = ({ breadcrumbs }) => {
  const jsonLd = useMemo(
    (): WithContext<BreadcrumbList> => ({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((breadcrumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: breadcrumb.label,
        ...(breadcrumb.href && { item: breadcrumb.href }),
      })) as ListItem[],
    }),
    [breadcrumbs]
  );

  useEffect(() => {
    if (!breadcrumbs.length) return;

    return createJsonLdScript("breadcrumb-schema", jsonLd);
  }, [jsonLd, breadcrumbs]);

  return null;
};

export default BreadCrumbSchema;
