import { NextRequest, NextResponse } from "next/server";
import { fetchProductDetail } from "@/actions/productDetails";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const urlKey = searchParams.get("urlKey");
    const sku = searchParams.get("sku");
    const configurableProductId = searchParams.get("configurableProductId");

    if (!urlKey && !sku) {
      return NextResponse.json(
        { error: "urlKey or sku is required" },
        { status: 400 }
      );
    }

    const response = await fetchProductDetail({
      ...(urlKey && { urlKey }),
      ...(sku && { sku }),
      ...(configurableProductId && { configurableProductId }),
    });

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch product details",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
