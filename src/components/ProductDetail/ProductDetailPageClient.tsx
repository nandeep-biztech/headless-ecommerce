"use client";

import { ProductAPI } from "headless-api-wrapper-types";
import ProductDetailContainer from "./ProductDetailContainer";
import { useSetting } from "@/contexts/SettingContext";
import { addProductToCookie } from "@/utils/recentlyProducts";
import { useEffect } from "react";

interface ProductDetailPageClientProps {
  baseProduct: ProductAPI.ProductDetailsResult;
}

const ProductDetailPageClient = ({
  baseProduct,
}: ProductDetailPageClientProps) => {
  const { recentlyProductsSettings } = useSetting();

  useEffect(() => {
    addProductToCookie(
      baseProduct.id,
      baseProduct.sku,
      recentlyProductsSettings.lifetime
    );
  }, [baseProduct.id, baseProduct.sku, recentlyProductsSettings.lifetime]);

  return (
    <ProductDetailContainer
      baseProduct={baseProduct}
    />
  );
};

export default ProductDetailPageClient;




