"use client";

import ProductSlider from "@/components/ProductSlider";
import ProductSliderSkeleton from "@/components/ProductSliderSkeleton";
import { useLocalization } from "@/contexts/LocalizationContext";
import { ProductAPI } from "headless-api-wrapper-types";
import { useEffect, useState } from "react";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";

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

  if (isRelatedProductsLoading) return <ProductSliderSkeleton length={6} />;

  if (!relatedProducts?.length) return null;

  return (
    <section className="product-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container">
        <h2 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
          {localization.products.relatedProducts}
        </h2>
        <div className="product-slider relative">
          <ProductSlider
            products={relatedProducts}
            title={"Related Products"}
          />
        </div>
      </div>
    </section>
  );
};

export default RelatedProducts;
