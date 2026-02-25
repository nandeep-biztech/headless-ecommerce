"use server";

import { cache } from "react";
import client, { createCustomerClientInstance } from "@/lib/apiClient";
import { ProductAPI, ReviewAPI } from "headless-api-wrapper-types";
import { connectRedis, getDataFromRedis, setDataInRedis } from "@/cache";
import {
  fetchCurrentCurrencyFromCookies,
  fetchCurrentCustomerGroupIdFromCookies,
  fetchStoreDetailsFromCookies,
} from "@/utils/cookies";

// Request-level cache: deduplicates calls within the same render pass only
// Redis cache: provides persistent caching across page refreshes
export const fetchProductDetail = cache(
  async (
    payload: Omit<ProductAPI.ProductDetailsBody, "storeId" | "currencyCode">
  ): Promise<ProductAPI.ProductDetailsResult | null> => {
    try {
      await connectRedis();

      const storeDetails = await fetchStoreDetailsFromCookies();
      const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
      const currencyName = await fetchCurrentCurrencyFromCookies();

      // Build cache key with all relevant parameters
      const cacheKeyParts = [
        "product-detail",
        `storeId=${storeDetails?.storeId.toString()}`,
        `customerGroupId=${customerGroupId}`,
        `currencyName=${currencyName}`,
        ...(payload.urlKey ? [`urlKey=${payload.urlKey}`] : []),
      ];
      const [tag, ...params] = cacheKeyParts;
      const cacheKey = `${tag}:${params.join("&")}`;

      // Check cache first
      const cachedResponse = await getDataFromRedis(cacheKey);
      if (cachedResponse) {
        // Cached response has structure { status: "success", data: ... }
        const cachedData = cachedResponse as {
          status: string;
          data: ProductAPI.ProductDetailsResult;
        };
        return cachedData.data ?? null;
      }

      const response = await (await client())
        .request("getProductDetails")
        .query(payload)
        .execute();

      // Cache the response if successful
      if (response.data) {
        await setDataInRedis(cacheKey, response);
      }

      return response.data;
    } catch (error) {
      console.error("Failed to fetch product details:", error);
      return null;
    }
  }
);

export const fetchProductReviews = async (
  payload: Omit<ReviewAPI.ReviewDataBody, "storeId">
): Promise<ReviewAPI.ReviewData | null> => {
  try {
    await connectRedis();

    const storeDetails = await fetchStoreDetailsFromCookies();
    const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
    const currencyName = await fetchCurrentCurrencyFromCookies();

    // Build cache key with all relevant parameters
    const cacheKeyParts = [
      "product-reviews",
      `storeId=${storeDetails?.storeId.toString()}`,
      `customerGroupId=${customerGroupId}`,
      `currencyName=${currencyName}`,
      `sku=${payload.sku}`,
      ...(payload.pageNumber ? [`pageNumber=${payload.pageNumber}`] : []),
    ];
    const [tag, ...params] = cacheKeyParts;
    const cacheKey = `${tag}:${params.join("&")}`;

    // Check cache first
    const cachedResponse = await getDataFromRedis(cacheKey);
    if (cachedResponse) {
      // Cached response has structure { status: "success", data: ... }
      const cachedData = cachedResponse as {
        status: string;
        data: ReviewAPI.ReviewData;
      };
      return cachedData.data ?? null;
    }

    const response = await (await client())
      .request("getReviewData")
      .query(payload)
      .execute();

    // Cache the response if successful
    if (response.data) {
      await setDataInRedis(cacheKey, response);
    }

    return response.data;
  } catch (error) {
    console.error("Failed to fetch product review listing:", error);
    return null;
  }
};

export const saveProductReview = async (
  formData: Omit<ReviewAPI.ReviewSubmitBody, "storeId">,
  isLoggedIn: boolean,
  reCaptchaToken: string
): Promise<ReviewAPI.ReviewSubmitResponse | null> => {
  try {
    let clientInstance;
    if (isLoggedIn) {
      clientInstance = await createCustomerClientInstance();
    } else {
      clientInstance = await client();
    }
    if (clientInstance) {
      const response = await clientInstance
        .request("saveReviewData")
        .body({ ...formData, reCaptchaToken })
        .execute();

      return response;
    }
    return {} as ReviewAPI.ReviewSubmitResponse;
  } catch (error) {
    console.error("Failed to save product review:", error);
    return null;
  }
};

export const fetchProductBreadcrumbDetail = async (
  payload: Omit<ProductAPI.ProductBreadcrumbsBody, "storeId">
): Promise<ProductAPI.ProductBreadcrumbsResult | null> => {
  try {
    await connectRedis();

    const storeDetails = await fetchStoreDetailsFromCookies();
    const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
    const currencyName = await fetchCurrentCurrencyFromCookies();

    // Build cache key with all relevant parameters
    const cacheKeyParts = [
      "product-breadcrumb",
      `storeId=${storeDetails?.storeId.toString()}`,
      `customerGroupId=${customerGroupId}`,
      `currencyName=${currencyName}`,
      `sku=${payload.sku}`,
      ...(payload.categoryId ? [`categoryId=${payload.categoryId}`] : []),
    ];
    const [tag, ...params] = cacheKeyParts;
    const cacheKey = `${tag}:${params.join("&")}`;

    // Check cache first
    const cachedResponse = await getDataFromRedis(cacheKey);
    if (cachedResponse) {
      return cachedResponse as ProductAPI.ProductBreadcrumbsResult;
    }

    const response = await (await client())
      .request("getProductBreadcrumbs")
      .query(payload)
      .execute();

    // Cache the response if successful
    if (response.status === "success") {
      await setDataInRedis(cacheKey, response);
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch product details:", error);
    return null;
  }
};

export const fetchRelatedProducts = async (
  payload: Omit<ProductAPI.RelatedProductQuery, "storeId">
): Promise<ProductAPI.Product[] | null> => {
  try {
    const response = await (await client())
      .request("getRelatedProducts")
      .query(payload)
      .execute();

    return response.data?.relatedProducts;
  } catch (error) {
    console.error("Failed to fetch product details:", error);
    return null;
  }
};

export const fetchRecentlyViewProducts = async (
  payload: Omit<
    ProductAPI.AddRecentlyViewProductsRequest,
    "storeId" | "currencyCode"
  >
): Promise<ProductAPI.Product[] | null> => {
  try {
    const response = await(await client())
      .request("addRecentlyViewedProducts")
      .body(payload)
      .execute();

    return response.data?.recentlyProducts;
  } catch (error) {
    console.error("Failed to fetch recently view products:", error);
    return null;
  }
};
