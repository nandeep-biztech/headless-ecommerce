import { NextResponse } from "next/server";
import { createCustomerClientInstance } from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const pageNumber = searchParams.get("pageNumber");
    console.log(pageNumber, "pageNumber GD")
    const client = await createCustomerClientInstance();

    if (client) {
      const response = await client
        .request("getAllAddress")
        .query({ pageNumber })
        .execute();
        console.log(response, "response GD 2")

        return NextResponse.json(response);
    }
  } catch (error) {
    console.error(`Failed to fetch account reviews:`, error);
    return apiErrorResponse();
  }
}
