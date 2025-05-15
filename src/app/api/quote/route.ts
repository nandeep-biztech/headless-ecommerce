import { NextResponse } from "next/server";
import client from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";
import { COOKIE_STORAGE_KEY } from "@/constants/customer";

export async function GET() {
  try {
    const quoteId = cookies().get(COOKIE_STORAGE_KEY.QUOTE_ID)?.value;

    const response = await (await client())
      .request("quoteList")
      .query({ quoteId })
      .execute();

    if (response.status !== "success") {
      return NextResponse.json({
        status: "success",
        message: "ok",
        data: {
          items: [],
          quoteCount: 0,
        },
      });
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to fetch quote:`, error);
    return apiErrorResponse();
  }
}
