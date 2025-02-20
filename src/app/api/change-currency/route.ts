import client from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    if (!data.cartId || !data.currencyCode) {
      return apiErrorResponse("Missing required fields", 400);
    }

    const response = await (await client())
      .request("changeCurrency")
      .body(data)
      .execute();
    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to change currency:`, error);
    return apiErrorResponse();
  }
}
