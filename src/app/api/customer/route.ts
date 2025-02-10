import { NextResponse } from "next/server";
import { createCustomerClientInstance } from "@/lib/apiClient";
import { apiErrorResponse, apiResponse } from "@/utils/apiResponse";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      return NextResponse.json(
        await client.request("getCustomerInfo").execute()
      );
    }

    return apiResponse();
  } catch (error) {
    console.error(`Failed to fetch customer info:`, error);
    return apiErrorResponse();
  }
}
