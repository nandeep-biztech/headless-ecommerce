import { NextResponse } from "next/server";
import client from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const cartId = searchParams.get("cartId");

    if (!cartId) return apiErrorResponse("Missing parameter", 400);

    const response = await (await client())
      .request("fetchPaymentMethods")
      .query({ cartId })
      .execute();

    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to fetch available payment methods:`, error);
    return apiErrorResponse();
  }
}
