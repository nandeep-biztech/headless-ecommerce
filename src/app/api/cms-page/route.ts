import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { CmsPageAPI } from "headless-api-wrapper-types";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const urlKey = searchParams.get("urlKey") ?? "";

  try {
    const payload: Omit<CmsPageAPI.CmsPageRequest, "storeId"> = {
      urlKey: urlKey,
    };

    const response: CmsPageAPI.CmsPageResponse = await (
      await client()
    )
      .request("getCmsPage")
      .query(payload)
      .execute();

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch cms page details:", error);
  }
}
