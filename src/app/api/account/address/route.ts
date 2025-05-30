import { NextResponse } from "next/server";
import { createCustomerClientInstance } from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const pageNumber = searchParams.get("pageNumber");
    const isDefault = searchParams.get("isDefault");
    const limit = searchParams.get("limit");
    const isCheckoutPage = searchParams.get("isCheckoutPage");
    const client = await createCustomerClientInstance();

    if (client) {
      const response = await client
        .request("getAllAddress")
        .query({ pageNumber, isDefault, limit, fromCheckout: isCheckoutPage})
        .execute();

        return NextResponse.json(response);
    }
  } catch (error) {
    console.error(`Failed to fetch account reviews:`, error);
    return apiErrorResponse();
  }
}
