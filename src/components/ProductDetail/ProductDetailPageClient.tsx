"use client";

import {
  BreadcrumbSchema,
  addUrlToLastBreadcrumb,
} from "headless-analytics-scripts";
import { BreadcrumbItem } from "@/types/productList.types";
import { ProductAPI } from "headless-api-wrapper-types";
import Link from "next/link";
import ProductDetailContainer from "./ProductDetailContainer";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useSetting } from "@/contexts/SettingContext";
import { useCallback } from "react";
import { addProductToCookie } from "@/utils/recentlyProducts";
import { useEffect } from "react";
import Breadcrumb from "./Utilities/Breadcrumb";

interface ProductDetailPageClientProps {
  baseProduct: ProductAPI.ProductDetailsResult;
  breadcrumbs: BreadcrumbItem[];
  urlKey: string;
}

const ProductDetailPageClient = ({
  baseProduct,
  breadcrumbs,
  urlKey,
}: ProductDetailPageClientProps) => {
  const { storeURL } = useLocalization();
  const { recentlyProductsSettings } = useSetting();

  // Add product to cookie for recently viewed tracking (client-side only)
  useEffect(() => {
    addProductToCookie(
      baseProduct.id,
      baseProduct.sku,
      recentlyProductsSettings.lifetime
    );
  }, [baseProduct.id, baseProduct.sku, recentlyProductsSettings.lifetime]);

  const BreadcrumbLink = useCallback(
    (props: React.ComponentProps<typeof Link>) => <Link {...props} />,
    []
  );

  return (
    <>
      {/* Breadcrumb Schema */}
      <BreadcrumbSchema
        breadcrumbs={addUrlToLastBreadcrumb(
          breadcrumbs,
          `${breadcrumbs[breadcrumbs.length - 2]?.href
          }/${urlKey}`
        )}
      />
      <Breadcrumb
        LinkComponent={BreadcrumbLink}
        items={breadcrumbs}
        breadcrumbWrapperClassName="border-t border-b bg-lightbg"
      />
      <ProductDetailContainer
        baseProduct={baseProduct}
        breadcrumbs={breadcrumbs}
      />
    </>
  );
};

export default ProductDetailPageClient;




