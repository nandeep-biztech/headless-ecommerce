import { NextResponse } from "next/server";
import client from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const response = await (await client()).request("getCountryList").execute();
    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to fetch countries:`, error);
    return apiErrorResponse();
  }
}
