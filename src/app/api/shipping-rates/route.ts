import client from "@/lib/apiClient";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    if (!data.cartId || !data.address?.countryId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const response = await (await client(false))
      .request("shippingMethods")
      .body(data)
      .execute();
    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to fetch shipping rates:`, error);
    return NextResponse.json(
      { error: "Failed to fetch shipping rates" },
      { status: 500 }
    );
  }
}
