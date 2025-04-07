import { BreadcrumbList, ListItem, WithContext } from "schema-dts";
import React, { useEffect, useMemo } from "react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadCrumbSchemaProps {
  breadcrumbs: BreadcrumbItem[];
}

const BreadCrumbSchema: React.FC<BreadCrumbSchemaProps> = ({ breadcrumbs }) => {
  const jsonLd = useMemo((): WithContext<BreadcrumbList> => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((breadcrumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: breadcrumb.label,
      ...(breadcrumb.href && { item: breadcrumb.href }),
    })) as ListItem[],
  }), [breadcrumbs]);

  useEffect(() => {
    if (!breadcrumbs.length) return;
    
    const scriptId = 'breadcrumb-schema';
    let script = document.getElementById(scriptId) as HTMLScriptElement;
    
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    
    script.textContent = JSON.stringify(jsonLd);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [jsonLd, breadcrumbs]);

  return null;
};

export default BreadCrumbSchema;
