"use client";

import ProductSlider from "@/components/ProductSlider";
import ProductSliderSkeleton from "@/components/ProductSliderSkeleton";
import { useProductContext } from "@/contexts/ProductContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fetchRelatedProducts } from "@/actions/productDetails";
import { ProductAPI } from "headless-api-wrapper-types";
import React, { memo, useState, useEffect } from "react";

const RelatedProducts = memo(() => {
  const { productDetails } = useProductContext();
  const { localization } = useLocalization();

  const [relatedProducts, setRelatedProducts] = useState<ProductAPI.Product[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  const [lastFetchedSku, setLastFetchedSku] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const fetchRelatedProductsData = async () => {
      // Only fetch if we have a productSku and it's different from last fetch
      if (!productDetails?.sku) {
        setIsLoading(false);
        setRelatedProducts([]);
        setLastFetchedSku(undefined);
        return;
      }

      // Prevent duplicate API calls for the same SKU
      if (lastFetchedSku === productDetails?.sku) {
        return;
      }

      try {
        setIsLoading(true);
        const response = await fetchRelatedProducts({
          sku: productDetails?.sku,
        });

        setRelatedProducts(response || []);
        setLastFetchedSku(productDetails?.sku);
      } catch (error) {
        console.error("Error fetching related products:", error);
        setRelatedProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRelatedProductsData();
  }, [productDetails?.sku, lastFetchedSku]);

  if (isLoading) return <ProductSliderSkeleton length={6} />;

  if (!relatedProducts?.length) return null;

  return (
    <section className="product-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container">
        <h2 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
          {localization.products.relatedProducts}
        </h2>
        <div className="product-slider relative">
          <ProductSlider products={relatedProducts} />
        </div>
      </div>
    </section>
  );
});

RelatedProducts.displayName = "RelatedProducts";

export default RelatedProducts;
