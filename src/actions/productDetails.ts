"use server";

import client from "@/lib/apiClient";
import { ProductAPI, ReviewAPI } from "headless-api-wrapper-types";
import { Product } from "headless-api-wrapper-types/src/modules/common/product";

export const fetchProductDetail = async (
  payload: Omit<ProductAPI.ProductDetailsBody, "storeId">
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

export const fetchProductReviews = async (
  payload: Omit<ReviewAPI.ReviewDataBody, "storeId">
): Promise<ReviewAPI.ReviewData | null> => {
  try{
    const response = await (await client())
      .request("getReviewData")
      .query(payload)
      .execute();

    return response.data;
  } catch (error) {
    console.error("Failed to fetch product review listing:", error);
    return null;
  }
}

export const saveProductReview = async (
  formData: Omit<ReviewAPI.ReviewSubmitBody, "storeId">
): Promise<ReviewAPI.ReviewSubmitResponse | null> => {
  try{
    const response = await (await client())
      .request("saveReviewData")
      .body(formData)
      .execute();

      return response;
  } catch (error) {
    console.error("Failed to save product review:", error);
    return null;
  }
}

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
}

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
}