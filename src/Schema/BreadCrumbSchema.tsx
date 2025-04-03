import { BreadcrumbList, ListItem, WithContext } from "schema-dts";
import Script from "next/script";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadCrumbSchemaProps {
  breadcrumbs: BreadcrumbItem[];
}

const BreadCrumbSchema: React.FC<BreadCrumbSchemaProps> = ({ breadcrumbs }) => {
  if (!breadcrumbs.length) return null;

  const jsonLd: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((breadcrumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: breadcrumb.label,
      ...(breadcrumb.href && { item: breadcrumb.href }),
    })) as ListItem[],
  };

  return (
    <Script
      id="breadcrumb-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

export default BreadCrumbSchema;
