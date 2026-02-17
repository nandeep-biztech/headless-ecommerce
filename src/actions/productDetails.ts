"use server";

import { cache } from "react";
import client, { createCustomerClientInstance } from "@/lib/apiClient";
import { ProductAPI, ReviewAPI } from "headless-api-wrapper-types";

// Request-level cache: deduplicates calls within the same render pass only
// No persistent caching - each page refresh will fetch fresh data
export const fetchProductDetail = cache(
  async (
    payload: Omit<ProductAPI.ProductDetailsBody, "storeId" | "currencyCode">
  ): Promise<ProductAPI.ProductDetailsResult | null> => {
    try {
      const response = await (await client())
        .request("getProductDetails")
        .query(payload)
        .execute();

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
    const response = await (await client())
      .request("getReviewData")
      .query(payload)
      .execute();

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
    const response = await (await client())
      .request("getProductBreadcrumbs")
      .query(payload)
      .execute();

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
