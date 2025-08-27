import { NextRequest, NextResponse } from "next/server";
import { fetchProductBreadcrumbDetail } from "@/actions/productDetails";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get("categoryId");
    const sku = searchParams.get("sku");

    if (!sku) {
      return NextResponse.json({ error: "sku is required" }, { status: 400 });
    }

    const response = await fetchProductBreadcrumbDetail({
      ...(categoryId && { categoryId: Number(categoryId) }),
      sku,
    });

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch product breadcrumbs",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
