import { NextRequest, NextResponse } from "next/server";
// import client from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";

export const dynamic = "force-dynamic";
type Config = {
  url: string;
  localeCode: string;
  storeId: number;
  withCode: boolean;
};

export async function GET(request: NextRequest) {
  try {
    const config: Config[] = [
      {
        url: "tenant1.headless.com:3000",
        localeCode: "en",
        storeId: 1,
        withCode: true,
      },
      {
        url: "tenant1.headless.com:3000",
        localeCode: "fr",
        storeId: 5,
        withCode: true,
      },
      {
        url: "tenant1.headless.com:3000",
        localeCode: "it",
        storeId: 2,
        withCode: true,
      },
    ];

    const hostName = request.headers.get("host") ?? request.nextUrl.hostname;
    const response = config.filter((store: Config) => {
      return store.url === hostName;
    });

    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to fetch cart:`, error);
    return apiErrorResponse();
  }
}
