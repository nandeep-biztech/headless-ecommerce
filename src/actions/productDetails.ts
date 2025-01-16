import client from "@/lib/apiClient";
import { ProductAPI, ReviewAPI } from "headless-api-wrapper-types";

export const fetchProductDetail = async (
  payload: Omit<ProductAPI.ProductDetailsBody, "storeId">
): Promise<ProductAPI.Product | null> => {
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
): Promise<ReviewAPI.ReviewItem[] | null> => {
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