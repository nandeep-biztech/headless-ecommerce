import { NextResponse } from "next/server";
import client from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";
import { getCartIdFromCookie } from "@/actions/helper";
import { getCartNotFoundResponse } from "@/utils/helpers";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cartId = await getCartIdFromCookie();
    if (!cartId) return NextResponse.json(getCartNotFoundResponse());

    const response = await (await client())
      .request("cartItem")
      .query({ cartId })
      .execute();

    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to fetch cart:`, error);
    return apiErrorResponse();
  }
}
