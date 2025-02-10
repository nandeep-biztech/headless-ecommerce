"use client";

import React, { useContext } from "react";
import ProductDetails from "./ProductDetails";
import { LocalizationContext } from "@/contexts/LocalizationContext";

const ProductDetailPage = ({ params }: { params: { url_key: string } }) => {
  const { localization } = useContext(LocalizationContext);

  return (
    <ProductDetails
      localization={{
        inStock: localization.products.inStock,
        outOfStock: localization.products.outOfStock,
        customerReviews: localization.general.customerReviews,
      }}
      productSku={params.url_key}
    />
  );
};

export default ProductDetailPage;
