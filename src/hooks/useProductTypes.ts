import {
  fetchNewArrivalProducts,
  fetchPopularProducts,
  fetchTrendingProducts,
} from "@/actions/products";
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

      let fetchedProducts: ProductAPI.Product[] = [];
      switch (type) {
        case "popular":
          fetchedProducts = await fetchPopularProducts();
          break;
        case "trending":
          fetchedProducts = await fetchTrendingProducts();
          break;
        case "newArrivals":
          fetchedProducts = await fetchNewArrivalProducts();
          break;
        default:
          break;
      }

      setProducts(fetchedProducts);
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
