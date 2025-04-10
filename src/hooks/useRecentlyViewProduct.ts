import { fetchRecentlyViewProducts } from "@/actions/productDetails";
import { getRecentlyViewProductData } from "@/utils/recentlyProducts";
import { ProductAPI } from "headless-api-wrapper-types";
import { useEffect, useState } from "react";

export const useRecentlyViewProduct = (productId: number, maxProduct: number) => {
  const [products, setProducts] = useState<ProductAPI.Product[] | undefined>(
    undefined
  );
  const [loading, setLoading] = useState<boolean>(false);


  const fetchProductByType = async (productId: number) => {
    try {
      setLoading(true);
      const retrieveProductData = getRecentlyViewProductData(productId, maxProduct);
      if (retrieveProductData.length > 0) { // Check if retrieveProductData is not a blank array
        const fetchedProducts: ProductAPI.Product[] | null = await fetchRecentlyViewProducts({productData: retrieveProductData});
        setProducts(fetchedProducts || []);
      }
    } catch (error) {
      console.error(`Failed to fetch related products:`, error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductByType(productId);
  }, [productId]);

  return { products, loading };
};
