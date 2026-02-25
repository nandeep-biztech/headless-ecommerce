"use server";

import { DEFAULT_IMAGE_PATH } from "@/constants";
import client from "@/lib/apiClient";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import { CategoryAPI, FaqAPI } from "headless-api-wrapper-types";
import { connectRedis, getDataFromRedis, setDataInRedis } from "@/cache";
import { fetchStoreDetailsFromCookies } from "@/utils/cookies";

export async function getFeaturedCategories(): Promise<
  CategoryAPI.ExploreCategories[]
> {
  try {
    const clientApi = await client();
    const response = await fetchWithCache(
      async () => {
        return clientApi.request("getCategories").execute();
      },
      {
        cacheTitle: "featured-categories",
        tagsTitle: "featured-categories",
        additionalParamsList: ["storeId"],
      }
    );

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
    await connectRedis();

    const storeDetails = await fetchStoreDetailsFromCookies();

    const cacheKey = `category:urlKey=${categoryUrl}&storeId=${storeDetails?.storeId.toString()}`;

    // Check cache first
    const cachedResponse = await getDataFromRedis(cacheKey);
    if (cachedResponse) {
      return cachedResponse as CategoryAPI.BreadcrumbCategoryResponse;
    }

    const payload: Omit<CategoryAPI.BreadcrumbCategoryBody, "storeId"> = {
      categoryUrl,
    };

    const response: CategoryAPI.BreadcrumbCategoryResponse = await (
      await client()
    )
      .request("getBreadcrumbCategories")
      .query(payload)
      .execute();

    // Cache the response
    if (response.status === "success") {
      await setDataInRedis(cacheKey, response);
    }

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
    const response: FaqAPI.CategoryFaqResponse = await (await client())
      .request("getCategoryFaq")
      .query({ categoryId })
      .execute();

    return response;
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
