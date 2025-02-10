"use server";

import { DEFAULT_IMAGE_PATH } from "@/constants";
import client from "@/lib/apiClient";
import { fetchStoreDetailsFromCookies } from "@/utils/cookies";
import { CategoryAPI, FaqAPI } from "headless-api-wrapper-types";
import { unstable_cache } from "next/cache";


// export async function getFeaturedCategories(): Promise<
//   CategoryAPI.ExploreCategories[]
// > {
//   try {
//     const response = await (await client()).request("getCategories").execute();
//     return (
//       response.data?.exploreCategories?.map(
//         (category: CategoryAPI.ExploreCategories) => ({
//           ...category,
//           customAttributes: {
//             ...category.customAttributes,
//             image: category.customAttributes?.image ?? DEFAULT_IMAGE_PATH,
//           },
//         })
//       ) || []
//     );
//   } catch (error) {
//     console.error("Failed to fetch featured categories:", error);
//     return [];
//   }
// }

export async function getFeaturedCategories(): Promise<
  CategoryAPI.ExploreCategories[]
> {
  try {
    const storeDetails = fetchStoreDetailsFromCookies();
    if (storeDetails?.storeId) {
      const clientApi = await await client();
      const response = await unstable_cache(
        async () => {
          return clientApi.request("getCategories").execute();
        },
        [`categories-${storeDetails.storeId}`],
        {
          tags: [`categories-${storeDetails.storeId}`],
          revalidate: 3600,
        }
      )();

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
    }

    return [];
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
