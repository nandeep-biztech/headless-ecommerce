"use server";

import { BlogAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";

export async function getBlogs({
  pageNumber,
  pageSize,
  searchText,
  category,
  archive,
  tag,
}: Omit<
  BlogAPI.BlogListingRequest,
  "storeId"
>): Promise<BlogAPI.BlogListingResponse> {
  try {
    const response = await (
      await client()
    )
      .request("getBlogs")
      .query({
        ...(pageNumber && { pageNumber }),
        ...(pageSize && { pageSize }),
        ...(searchText && { searchText }),
        ...(category && { category }),
        ...(archive && { archive }),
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
