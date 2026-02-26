"use client";

import {
  BreadcrumbSchema,
  addUrlToLastBreadcrumb,
} from "headless-analytics-scripts";
import { BreadcrumbItem } from "@/types/productList.types";
import Link from "next/link";
import { useCallback } from "react";
import { Breadcrumb } from "headless-ui-components/Utilities/Breadcrumb";

interface ProductBreadcrumbClientProps {
  breadcrumbs: BreadcrumbItem[];
  urlKey: string;
}

const ProductBreadcrumbClient = ({
  breadcrumbs,
  urlKey,
}: ProductBreadcrumbClientProps) => {
  const BreadcrumbLink = useCallback(
    (props: React.ComponentProps<typeof Link>) => <Link {...props} />,
    []
  );

  return (
    <>
      <BreadcrumbSchema
        breadcrumbs={addUrlToLastBreadcrumb(
          breadcrumbs,
          `${breadcrumbs.at(-2)?.href}/${urlKey}`
        )}
      />
      <Breadcrumb
        LinkComponent={BreadcrumbLink}
        items={breadcrumbs}
        breadcrumbWrapperClassName="border-t border-b bg-lightbg"
      />
    </>
  );
};

export default ProductBreadcrumbClient;
