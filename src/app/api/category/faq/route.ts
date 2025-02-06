import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { FaqAPI } from "headless-api-wrapper-types";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const categoryId = searchParams.get("categoryId") ?? "";

  try {
    const response: FaqAPI.CategoryFaqResponse = await (await client())
      .request("getCategoryFaq")
      .query({ categoryId })
      .execute();

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch category faqs:", error);
  }
}
