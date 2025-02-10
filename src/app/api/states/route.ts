import client from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";
import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const countryId = searchParams.get("countryCode");

  if (!countryId) return apiErrorResponse("Missing parameter", 400);

  try {
    const response = await (await client())
      .request("stateBasedOnCountry")
      .query({ countryCode: countryId })
      .execute();
    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to fetch states:`, error);
    return apiErrorResponse();
  }
}
