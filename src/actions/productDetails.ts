"use server";

import client, { createCustomerClientInstance } from "@/lib/apiClient";
import { ProductAPI, ReviewAPI } from "headless-api-wrapper-types";

export const fetchProductDetail = async (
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
};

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
  isLoggedIn: boolean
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
        .body(formData)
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
    const response = await (await client())
      .request("addRecentlyViewedProducts")
      .body(payload)
      .execute();

    return response.data?.recentlyProducts;
  } catch (error) {
    console.error("Failed to fetch recently view product details:", error);
    return null;
  }
};

// Consolidated function to fetch all product detail related data in a single call
export const fetchProductDetailWithDependencies = async (
  productSku: string,
  categoryId?: string,
  recentlyViewedProductData?: Array<{ id: string; sku: string }>
): Promise<{
  productDetails: ProductAPI.ProductDetailsResult | null;
  breadcrumbs: ProductAPI.ProductBreadcrumbsResult | null;
  relatedProducts: ProductAPI.Product[] | null;
  recentlyViewedProducts: ProductAPI.Product[] | null;
}> => {
  try {
    // Fetch all data in parallel
    const [productDetails, breadcrumbs, relatedProducts, recentlyViewedProducts] = await Promise.all([
      // Fetch product details
      fetchProductDetail({ urlKey: productSku }),
      
      // Fetch breadcrumbs if categoryId is provided
      categoryId ? fetchProductBreadcrumbDetail({
        categoryId: Number(categoryId),
        sku: productSku,
      }) : Promise.resolve(null),
      
      // Fetch related products
      fetchRelatedProducts({ sku: productSku }),
      
      // Fetch recently viewed products if data is provided
      recentlyViewedProductData && recentlyViewedProductData.length > 0 
        ? fetchRecentlyViewProducts({ productData: recentlyViewedProductData })
        : Promise.resolve(null),
    ]);

    return {
      productDetails,
      breadcrumbs,
      relatedProducts,
      recentlyViewedProducts,
    };
  } catch (error) {
    console.error("Failed to fetch product detail with dependencies:", error);
    return {
      productDetails: null,
      breadcrumbs: null,
      relatedProducts: null,
      recentlyViewedProducts: null,
    };
  }
};
