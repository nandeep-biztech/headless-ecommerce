import { NextResponse } from "next/server";

import { createCustomerCart } from "@/actions/cart";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    await createCustomerCart(data.forceCreate || false);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error("Failed to create cart:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create cart" },
      { status: 500 }
    );
  }
}
