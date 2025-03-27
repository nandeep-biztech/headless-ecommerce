import client from "@/lib/apiClient";
import { CmsPageAPI } from "headless-api-wrapper-types";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const response: CmsPageAPI.ContactUsPageResponse = await (
      await client()
    )
      .request("contactUsPage")
      .execute();

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch contact us page details:", error);
  }
}
