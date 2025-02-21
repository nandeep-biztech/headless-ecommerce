import { NextResponse } from "next/server";
import client from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const pageNumber = searchParams.get("pageNumber");
    const limit = searchParams.get("limit");

    const response = await (await client())
      .request("getReviews")
      .query({ pageNumber, limit })
      .execute();

    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to fetch account reviews:`, error);
    return apiErrorResponse();
  }
}
