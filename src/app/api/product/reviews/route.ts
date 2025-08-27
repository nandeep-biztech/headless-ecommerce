import { NextRequest, NextResponse } from "next/server";
import { fetchProductReviews } from "@/actions/productDetails";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sku = searchParams.get("sku");
    const pageNumber = searchParams.get("pageNumber");

    if (!sku) {
      return NextResponse.json({ error: "SKU is required" }, { status: 400 });
    }

    const response = await fetchProductReviews({
      sku,
      pageNumber: pageNumber ? parseInt(pageNumber) : 1,
    });

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch product reviews",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
