import { NextResponse } from "next/server";
import client from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";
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

    const response = await (await client())
      .request("quoteList")
      .query({ quoteId })
      .execute();

    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to fetch quote:`, error);
    return apiErrorResponse();
  }
}
