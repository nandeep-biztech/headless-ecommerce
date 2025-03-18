import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { SettingsAPI } from "headless-api-wrapper-types";
import { getCookie } from "@/utils/cookies";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const urlKey = searchParams.get("urlKey") ?? "";
  console.log("urlKey", urlKey);
  console.log("searchParams", searchParams);

  try {
    const payload: SettingsAPI.IdentifyModuleRequest = {
      storeCode: getCookie("CURRENT_LOCALE"),
      urlKey,
    };

    console.log("payload", payload);
    

    const response: SettingsAPI.IdentifyModuleResponse = await (await client())
      .request("identifyModule")
      .query(payload)
      .execute();

    return Response.json(response);
  } catch (error) {
    console.error(`Failed to find page: ${error}`);
  }
}
