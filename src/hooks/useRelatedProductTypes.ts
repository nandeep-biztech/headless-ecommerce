import { fetchRelatedProducts } from "@/actions/productDetails";
import { ProductAPI } from "headless-api-wrapper-types";
import { useEffect, useState } from "react";

export const useRelatedProductTypes = (sku: string) => {
  const [products, setProducts] = useState<ProductAPI.Product[] | undefined>(
    undefined
  );
  const [loading, setLoading] = useState<boolean>(false);

  const fetchProductByType = async (sku: string) => {
    try {
      setLoading(true);
      const fetchedProducts: ProductAPI.Product[] | null = await fetchRelatedProducts({sku:sku});
      setProducts(fetchedProducts || []);
    } catch (error) {
      console.error(`Failed to fetch related products:`, error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductByType(sku);
  }, [sku]);

  return { products, loading };
};
