"use client";

import { Breadcrumb } from "headless-ui-components";
import Link from "next/link";

const ProductListingBreadcrumb = () => {
  return (
    <Breadcrumb
      LinkComponent={Link}
      items={[
        { label: "Home", href: "/en" },
        { label: "Products", href: "/en/category/mens" },
      ]}
    />
  );
};

export default ProductListingBreadcrumb;
