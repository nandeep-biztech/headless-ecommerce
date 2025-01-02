"use server";

import { ProductAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";

type ProductRequestConfig = {
  endpoint: string;
  payloadType: string;
  responseKey?: string;
  errorMessage: string;
};

const PRODUCT_CONFIGS: Record<string, ProductRequestConfig> = {
  popular: {
    endpoint: "getPopularProducts",
    payloadType: "popular_products",
    responseKey: "popularProducts",
    errorMessage: "popular",
  },
  trending: {
    endpoint: "getTrendingProducts",
    payloadType: "trending_products",
    responseKey: "trendingProducts",
    errorMessage: "trending",
  },
  newArrivals: {
    endpoint: "getNewArrivals",
    payloadType: "new-arrivals",
    responseKey: "newArrivalProducts",
    errorMessage: "new arrival",
  },
  branded: {
    endpoint: "getBrandedProducts",
    payloadType: "branded_products",
    errorMessage: "branded",
  },
};

const fetchProducts = async <T>(
  type: keyof typeof PRODUCT_CONFIGS
): Promise<T> => {
  const config = PRODUCT_CONFIGS[type];
  try {
    const payload: Omit<
      | ProductAPI.PopularProductBody
      | ProductAPI.NewArrivalsProductBody
      | ProductAPI.TrendingProductBody
      | ProductAPI.BrandedProductBody,
      "storeId"
    > = {
      productType: config.payloadType,
    };
    const response = await (await client())
      .request(config.endpoint)
      .body(payload)
      .execute();

    if (config.responseKey) {
      const data = response.data as Record<string, T>;
      return data[config.responseKey] || ([] as T);
    }

    return response as T;
  } catch (error) {
    console.error(`Failed to fetch ${config.errorMessage} products:`, error);
    return [] as T;
  }
};

export const fetchPopularProducts = () =>
  fetchProducts<ProductAPI.Product[]>("popular");
export const fetchTrendingProducts = () =>
  fetchProducts<ProductAPI.Product[]>("trending");
export const fetchNewArrivalProducts = () =>
  fetchProducts<ProductAPI.Product[]>("newArrivals");
export const fetchBrandedProducts = () =>
  fetchProducts<ProductAPI.BrandedProductResponse>("branded");

export const searchProducts = async (
  payload: Omit<ProductAPI.ProductListBody, "storeId" | "categoryId">
): Promise<ProductAPI.Product[] | null> => {
  try {
    const response = await (await client())
      .request("getProductData")
      .body(payload)
      .execute();

    return response.data?.products;
  } catch (error) {
    console.error("Failed to fetch suggestions:", error);
    return null;
  }
};

// export const getProductDetails = async (sku: string): Promise<any | null> => {
//   try {
//     const response = await (await client())
//       .request("getProductDetails")
//       .body(payload)
//       .execute();

//     return response.data?.products;
//   }
// };