import { NextRequest, NextResponse } from "next/server";
import { getWishlistItem } from "@/actions/wishlist";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const wishlistItemId = searchParams.get("wishlistItemId");

    if (!wishlistItemId) {
      return NextResponse.json(
        { error: "wishlistItemId is required" },
        { status: 400 }
      );
    }

    const response = await getWishlistItem({
      wishlistItemId: Number(wishlistItemId),
    });

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch wishlist item",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
