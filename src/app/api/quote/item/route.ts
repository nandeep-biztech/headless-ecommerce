import { NextRequest, NextResponse } from "next/server";
import { getQuoteItem } from "@/actions/quote";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const quoteItemId = searchParams.get("quoteItemId");

    if (!quoteItemId) {
      return NextResponse.json(
        { error: "quoteItemId is required" },
        { status: 400 }
      );
    }

    const response = await getQuoteItem({ quoteItemId: Number(quoteItemId) });

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch quote item",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
