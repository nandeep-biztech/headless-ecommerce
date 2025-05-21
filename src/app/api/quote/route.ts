import { NextResponse } from "next/server";
import client from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";
import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import { QuoteAPI } from "headless-api-wrapper-types";
import { setQuoteCookie } from "@/actions/quote";

export async function GET() {
  try {
    const quoteId = cookies().get(COOKIE_STORAGE_KEY.QUOTE_ID)?.value;

    const response: QuoteAPI.QuoteListResponse = await (await client())
      .request("quoteList")
      .query({ quoteId })
      .execute();

    if (response.status !== "success") {
      return NextResponse.json({
        status: "success",
        message: "ok",
        data: {
          quoteId: "",
          items: [],
          quoteCount: 0,
        },
      });
    }

    if (response.data?.quoteId) {
      await setQuoteCookie(response.data?.quoteId);
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to fetch quote:`, error);
    return apiErrorResponse();
  }
}
