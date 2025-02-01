import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { ProductAPI } from "headless-api-wrapper-types";
import { useEffect, useState } from "react";

export type ProductType = "popular" | "trending" | "newArrivals";

export const useProductTypes = (productType: ProductType) => {
  const [products, setProducts] = useState<ProductAPI.Product[] | undefined>(
    undefined
  );
  const [loading, setLoading] = useState<boolean>(false);

  const fetchProductByType = async (type: ProductType) => {
    try {
      setLoading(true);
      const response: ProductAPI.Product[] = await fetchClient
        .endpoint(API_ROUTES.GET_PRODUCTS)
        .get({ type });
      setProducts(response);
    } catch (error) {
      console.error(`Failed to fetch ${type} products:`, error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductByType(productType);
  }, [productType]);

  return { products, loading };
};
