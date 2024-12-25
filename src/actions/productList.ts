"use server";

import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";

export async function fetchFilterPanel(
  categoryId: number | null
): Promise<CategoryAPI.ListingFilterSectionResponse | null> {
  try {
    const payload: CategoryAPI.ListingFilterSectionBody = {
      categoryId: categoryId ?? 0,
      storeId: 1,
    };
    const response: CategoryAPI.ListingFilterSectionResponse = await (
      await client()
    )
      .request("listingFilterSection")
      .query(payload)
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to fetch filter panel:", error);
    return null;
  }
}

export async function fetchBreadcrumbCategories(
  categoryUrl: string
): Promise<CategoryAPI.BreadcrumbCategoryResponse> {
  try {
    const payload: CategoryAPI.BreadcrumbCategoryBody = {
      categoryUrl,
      storeId: 1,
    };

    const response = await (await client())
      .request("getBreadcrumbCategories")
      .query(payload)
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to fetch breadcrumb categories:", error);
    throw new Error("Unable to fetch breadcrumb categories"); // Re-throw a new error
  }
}

export async function fetchProducts(
  categoryId: number | null,
  pageNumber: number = 1,
  searchText?: string,
  sortableAttribute?: string,
  sortOrder?: string
): Promise<ProductAPI.ProductListResponse> {
  try {
    const payload: ProductAPI.ProductListBody = {
      storeId: 1,
      categoryId: categoryId ?? 0,
      pageNumber,
      searchText,
      sortableAttribute,
      sortOrder,
    };

    const response = await (await client())
      .request("getProductData")
      .body(payload)
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    throw new Error("Unable to fetch products");
  }
}
