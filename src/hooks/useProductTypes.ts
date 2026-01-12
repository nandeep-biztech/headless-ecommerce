import { API_ROUTES } from "@/constants/apiRoutes";
import { getBrandFeaturedProducts } from "@/headless-artist-marketplace/actions/brand";
import { fetchClient } from "@/lib/fetchClient";
import { ProductAPI } from "headless-api-wrapper-types";
import { useCallback, useState } from "react";

export type ProductType =
  | "popular"
  | "trending"
  | "newArrivals"
  | "branded"
  | "crossSell"
  | "artworkProductSlider";

export const useProductTypes = () => {
  const [products, setProducts] = useState<ProductAPI.Product[] | undefined>(
    undefined
  );
  const [brandedProducts, setBrandedProducts] = useState<
    ProductAPI.BrandedProductResponse | undefined
  >(undefined);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchProductByType = useCallback(
    async (type: ProductType, urlKey?: string) => {
      try {
        setLoading(true);
        if (type === "branded") {
          const response: ProductAPI.BrandedProductResponse = await fetchClient
            .endpoint(API_ROUTES.GET_PRODUCTS)
            .get({ type });
          setBrandedProducts(response);
        } else if (type === "crossSell") {
          const response: ProductAPI.Product[] = await fetchClient
            .endpoint(API_ROUTES.GET_PRODUCTS)
            .get({ type });
          setProducts(response);
        } else if (type === "artworkProductSlider" && urlKey) {
          const response = await getBrandFeaturedProducts({ urlKey });
          setProducts(response.data?.products || []);
        } else {
          const response: ProductAPI.Product[] = await fetchClient
            .endpoint(API_ROUTES.GET_PRODUCTS)
            .get({ type });
          setProducts(response);
        }
      } catch (error) {
        console.error(`Failed to fetch ${type} products:`, error);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { products, brandedProducts, loading, fetchProductByType };
};
