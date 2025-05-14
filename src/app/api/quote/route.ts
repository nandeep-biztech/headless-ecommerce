import { NextResponse } from "next/server";
import { apiErrorResponse } from "@/utils/apiResponse";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";
import { quoteData } from "./quoteData";
import { COOKIE_STORAGE_KEY } from "@/constants/customer";

export async function GET() {
  try {
    const quoteId = cookies().get(COOKIE_STORAGE_KEY.QUOTE_ID)?.value;
    if (!quoteId) {
      return NextResponse.json({
        status: "success",
        message: "ok",
        data: {
          items: [],
          quoteCount: 0,
        },
      });
    }

    const filteredItems = quoteData.data?.items.filter(
      (item) => item.quoteId === quoteId
    );

    return NextResponse.json({
      status: "success",
      message: "ok",
      data: {
        items: filteredItems || [],
        quoteCount: filteredItems?.length || 0,
      },
    });
  } catch (error) {
    console.error(`Failed to fetch quote:`, error);
    return apiErrorResponse();
  }
}
