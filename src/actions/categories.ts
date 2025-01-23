"use server";

import { DEFAULT_IMAGE_PATH } from "@/constants";
import client from "@/lib/apiClient";
import { CategoryAPI, FaqAPI } from "headless-api-wrapper-types";

export async function getFeaturedCategories(): Promise<
  CategoryAPI.ExploreCategories[]
> {
  try {
    const response = await (await client()).request("getCategories").execute();
    return (
      response.data?.exploreCategories?.map(
        (category: CategoryAPI.ExploreCategories) => ({
          ...category,
          customAttributes: {
            ...category.customAttributes,
            image: category.customAttributes?.image ?? DEFAULT_IMAGE_PATH,
          },
        })
      ) || []
    );
  } catch (error) {
    console.error("Failed to fetch featured categories:", error);
    return [];
  }
}

export async function fetchCategoryDetails({
  categoryUrl,
}: {
  categoryUrl: string;
} & Partial<
  Omit<CategoryAPI.BreadcrumbCategoryBody, "storeId">
>): Promise<CategoryAPI.BreadcrumbCategoryResponse> {
  try {
    const payload: Omit<CategoryAPI.BreadcrumbCategoryBody, "storeId"> = {
      categoryUrl,
    };

    const response: CategoryAPI.BreadcrumbCategoryResponse = await (
      await client()
    )
      .request("getBreadcrumbCategories")
      .query(payload)
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to fetch category details:", error);
    return {
      data: {
        breadcrumbs: [],
        categoryDetail: {
          ...({} as CategoryAPI.CategoryDetail),
        },
      },
      status: "error",
    } as CategoryAPI.BreadcrumbCategoryResponse;
  }
}

export async function fetchCategoryFaqs({
  categoryId,
}: Partial<
  Omit<FaqAPI.CategoryFaqRequest, "storeId">
> = {}): Promise<FaqAPI.CategoryFaqResponse> {
  try {
    const response = await fetch(
      `${process.env.BASE_URL}/api/faqs/${categoryId}`
    );
    const data: FaqAPI.CategoryFaqResponse = await response.json();

    return data;
  } catch (error) {
    console.error("Failed to fetch category FAQs:", error);
    return {
      data: {
        faq: [],
      },
      status: "error",
    } as FaqAPI.CategoryFaqResponse;
  }
}
