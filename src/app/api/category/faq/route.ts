import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { FaqAPI } from "headless-api-wrapper-types";
import { connectRedis, getDataFromRedis, setDataInRedis } from "@/cache";
import { fetchStoreDetailsFromCookies } from "@/utils/cookies";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const categoryId = searchParams.get("categoryId") ?? "";
  const storeDetails = await fetchStoreDetailsFromCookies();

  try {
    await connectRedis();

    const cacheKey = `category:faq:${categoryId}&storeId=${storeDetails?.storeId}`;
    const cachedResponse = await getDataFromRedis(cacheKey);
    if (cachedResponse) {
      return Response.json(cachedResponse);
    }

    const response: FaqAPI.CategoryFaqResponse = await (await client())
      .request("getCategoryFaq")
      .query({ categoryId })
      .execute();

    if (response.status === "success") {
      await setDataInRedis(cacheKey, response);
    }

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch category faqs:", error);
  }
}
