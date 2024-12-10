"use server";

import { ProductAPI } from "headless-api-wrapper-types";
import createApiClientInstance from "@/lib/apiClient";

type ProductRequestConfig = {
  endpoint: string;
  payloadType: string;
  responseKey: string;
  errorMessage: string;
};

const PRODUCT_CONFIGS: Record<string, ProductRequestConfig> = {
  popular: {
    endpoint: "getPopularProducts",
    payloadType: "popular_products",
    responseKey: "popular_products",
    errorMessage: "popular",
  },
  trending: {
    endpoint: "getTrendingProducts",
    payloadType: "trending_products",
    responseKey: "trending_products",
    errorMessage: "trending",
  },
  newArrivals: {
    endpoint: "getNewArrivals",
    payloadType: "new-arrivals",
    responseKey: "new_arrival_products",
    errorMessage: "new arrival",
  },
};

const fetchProducts = async (
  type: keyof typeof PRODUCT_CONFIGS
): Promise<ProductAPI.Product[]> => {
  const config = PRODUCT_CONFIGS[type];
  try {
    const payload:
      | ProductAPI.PopularProductBody
      | ProductAPI.NewArrivalsProductBody
      | ProductAPI.TrendingProductBody = {
      storeId: 1,
      productType: config.payloadType,
    };
    const client = await createApiClientInstance();
    const response = await client
      .request(config.endpoint)
      .query(payload)
      .execute();

    const data = response.data as Record<string, ProductAPI.Product[]>;

    return data[config.responseKey] || [];
  } catch (error) {
    console.error(`Failed to fetch ${config.errorMessage} products:`, error);
    return [];
  }
};

export const fetchPopularProducts = () => fetchProducts("popular");
export const fetchTrendingProducts = () => fetchProducts("trending");
export const fetchNewArrivalProducts = () => fetchProducts("newArrivals");
