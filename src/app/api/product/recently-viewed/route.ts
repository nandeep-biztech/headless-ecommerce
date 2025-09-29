import { NextRequest, NextResponse } from "next/server";
import { fetchRecentlyViewProducts } from "@/actions/productDetails";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.productData || !Array.isArray(body.productData)) {
      return NextResponse.json(
        { error: "Invalid productData" },
        { status: 400 }
      );
    }

    const response = await fetchRecentlyViewProducts({
      productData: body.productData,
    });

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch recently viewed products",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
