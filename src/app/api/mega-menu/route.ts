import { NextResponse } from "next/server";
import client from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";
import { unstable_cache } from "next/cache";
import { fetchStoreDetailsFromCookies } from "@/utils/cookies";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const storeDetails = fetchStoreDetailsFromCookies();
    if (!storeDetails?.storeId) {
      return apiErrorResponse();
    } else {
      const clientApi = await await client();
      const response = await unstable_cache(
        async () => {
          return clientApi.request("getMegaMenu").execute();
        },
        [`mega-menu-${storeDetails.storeId}`],
        {
          tags: [`mega-menu-${storeDetails.storeId}`],
          revalidate: 3600,
        }
      )();
      return NextResponse.json(response);
    }
  } catch (error) {
    console.error("Failed to fetch mega menu:", error);
    return apiErrorResponse();
  }
}
