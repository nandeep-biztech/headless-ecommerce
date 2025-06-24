import { getCartIdFromCookie, getQuoteIdFromCookie } from "@/actions/helper";
import client from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";
import { getCartNotFoundResponse } from "@/utils/helpers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const cartId = await getCartIdFromCookie();
    if (!cartId) return NextResponse.json(getCartNotFoundResponse());

    if (!data.currencyCode) {
      return apiErrorResponse("Missing required fields", 400);
    }

    const quoteId = await getQuoteIdFromCookie();

    const response = await(await client())
      .request("changeCurrency")
      .body({
        ...data,
        ...(quoteId && { quoteId }),
        ...(cartId && { cartId }),
      })
      .execute();
    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to change currency:`, error);
    return apiErrorResponse();
  }
}
