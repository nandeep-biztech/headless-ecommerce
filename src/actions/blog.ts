"use server";

import { BlogAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";

export async function getBlogs(
  {
    pageNumber,
    pageSize,
    searchText,
    category,
    month,
    tag,
  }: Omit<BlogAPI.BlogListingRequest, "storeId">,
  cacheResponse: boolean = false
): Promise<BlogAPI.BlogListingResponse> {
  try {
    const clientApi = await client();
    if (cacheResponse) {
      const response = await fetchWithCache(
        async () => {
          return clientApi
            .request("getBlogs")
            .query({ ...(pageSize && { pageSize }) })
            .execute();
        },
        {
          cacheTitle: `home-page-blogs`,
          tagsTitle: "home-page-blogs",
          additionalParamsList: ["storeId"],
        }
      );

      return response;
    }

    const response = clientApi
      .request("getBlogs")
      .query({
        ...(pageNumber && { pageNumber }),
        ...(pageSize && { pageSize }),
        ...(searchText && { searchText }),
        ...(category && { category }),
        ...(month && { month }),
        ...(tag && { tag }),
      })
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to fetch blogs:", error);
    return {} as BlogAPI.BlogListingResponse;
  }
}

export async function getBlogLeftPanel(): Promise<BlogAPI.BlogLeftLayerResponse> {
  try {
    const response = await (await client()).request("blogsLeftLayer").execute();

    return response;
  } catch (error) {
    console.error("Failed to fetch blog left panel:", error);
    return {} as BlogAPI.BlogLeftLayerResponse;
  }
}

export async function getBlogDetails({
  urlKey,
}: Omit<
  BlogAPI.BlogDetailRequest,
  "storeId"
>): Promise<BlogAPI.BlogDetailResponse> {
  try {
    const response = await (await client())
      .request("blogDetail")
      .query({ urlKey })
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to fetch blog details:", error);
    return {} as BlogAPI.BlogDetailResponse;
  }
}
