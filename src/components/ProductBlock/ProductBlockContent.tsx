"use client";

import { ProductType, useProductTypes } from "@/hooks/useProductTypes";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ProductSlider = dynamic(() => import("@/components/ProductSlider"));
const ProductBlockSkeleton = dynamic(() => import("./ProductBlockSkeleton"));

interface Props {
  productType: ProductType;
  blockTitle: string;
  headerPositionClassName?: string;
}

const ProductBlockContent = ({
  productType,
  blockTitle,
  headerPositionClassName = "text-center",
}: Props) => {
  const { products, loading, fetchProductByType } = useProductTypes();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setError(null);
        await fetchProductByType(productType);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Failed to load products. Please try again later.");
      }
    };

    fetchProducts();
  }, [productType, fetchProductByType]);

  // Loading state
  if (loading) {
    return <ProductBlockSkeleton length={6} />;
  }

  // Error state
  if (error || !products?.length) {
    return null;
  }

  // Success state - render products
  return (
    <section className="product-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container">
        <h2
          className={`text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 ${headerPositionClassName}`}
        >
          {blockTitle}
        </h2>
        <div className="product-slider relative">
          <ProductSlider products={products} title={blockTitle} />
        </div>
      </div>
    </section>
  );
};

export default ProductBlockContent;
