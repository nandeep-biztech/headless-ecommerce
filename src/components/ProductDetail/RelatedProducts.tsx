"use client";

import ProductSlider from "@/components/ProductSlider";
import { useLocalization } from "@/contexts/LocalizationContext";
import { ProductAPI } from "headless-api-wrapper-types";
import { useEffect, useState } from "react";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { ProductBlockSkeleton } from "@/components/ProductBlock";

interface RelatedProductsProps {
  sku: string;
}

const RelatedProducts = ({ sku }: RelatedProductsProps) => {
  const { localization } = useLocalization();
  const [relatedProducts, setRelatedProducts] = useState<ProductAPI.Product[]>(
    []
  );
  const [isRelatedProductsLoading, setIsRelatedProductsLoading] =
    useState<boolean>(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsRelatedProductsLoading(true);

        const apiResponse: ProductAPI.Product[] | null = await fetchClient
          .endpoint(API_ROUTES.GET_PRODUCT_RELATED)
          .get({
            sku,
          });

        if (!apiResponse) {
          setRelatedProducts([]);
          return;
        }

        setRelatedProducts(apiResponse);
      } catch (error) {
        console.error("RelatedProducts: Error in fetchData:", error);
        setRelatedProducts([]);
      } finally {
        setIsRelatedProductsLoading(false);
      }
    };

    fetchData();
  }, [sku]);

  if (isRelatedProductsLoading) return <ProductBlockSkeleton length={6} />;

  if (!relatedProducts?.length) return null;

  return (
    <section className="product-slider-wrapper pt-[40px] xl:pt-[54px] 2xl:pt-[70px]">
      <div className="container">
        <h2 className="text-[24px] lg:text-[32px] xl:text-[36px] 2xl:text-[40px] leading-snug 2xl:leading-[58px] font-semibold mb-4 xl:mb-8 text-center ">
          {localization.products.relatedProducts}
        </h2>
        <div className="product-slider relative">
          <ProductSlider
            products={relatedProducts}
            title={localization.products.relatedProducts}
          />
        </div>
      </div>
    </section>
  );
};

export default RelatedProducts;
