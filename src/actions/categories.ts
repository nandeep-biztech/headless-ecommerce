"use server";

import { DEFAULT_IMAGE_PATH } from "@/constants";
import client from "@/lib/apiClient";
import { ProductAPI } from "headless-api-wrapper-types";

export async function getFeaturedCategories(): Promise<ProductAPI.ExploreCategories[]> {
  try {
    const response = await (await client()).request("getCategories").execute();
    return response.data?.exploreCategories?.map(
      (category: ProductAPI.ExploreCategories) => ({
        ...category,
        customAttributes: {
          ...category.customAttributes,
          image: category.customAttributes?.image ?? DEFAULT_IMAGE_PATH,
        },
      })
    ) || [];
  } catch (error) {
    console.error("Failed to fetch featured categories:", error);
    return [];
  }
}
