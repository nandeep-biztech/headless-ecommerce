import { NextRequest, NextResponse } from "next/server";
import { fetchRelatedProducts } from "@/actions/productDetails";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sku = searchParams.get("sku");

    if (!sku) {
      return NextResponse.json({ error: "SKU is required" }, { status: 400 });
    }

    const response = await fetchRelatedProducts({ sku });

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch related products",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
