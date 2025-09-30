import { NextResponse } from "next/server";
import { apiErrorResponse } from "@/utils/apiResponse";
import { getBannerData } from "@/actions/banner";

export async function GET() {
  try {
    const bannerData = await getBannerData();
    return NextResponse.json(bannerData);
  } catch (error) {
    console.error(`Failed to fetch banner info:`, error);
    return apiErrorResponse();
  }
}
