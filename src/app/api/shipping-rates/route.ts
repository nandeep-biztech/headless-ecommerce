import { deleteCartCookie, getCartIdFromCookie } from "@/actions/helper";
import client from "@/lib/apiClient";
import { getCartNotFoundResponse, isCartExpired } from "@/utils/helpers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const cartId = await getCartIdFromCookie();
    if (!cartId) return NextResponse.json(getCartNotFoundResponse());

    if (!data.address?.countryId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const response = await (
      await client()
    )
      .request("shippingMethods")
      .body({ ...data, cartId })
      .execute();

    if (isCartExpired(response)) {
      await deleteCartCookie();
    }
    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to fetch shipping rates:`, error);
    return NextResponse.json(
      { error: "Failed to fetch shipping rates" },
      { status: 500 }
    );
  }
}
