import client from "@/lib/apiClient";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const countryId = searchParams.get("countryCode");

  if (!countryId) {
    return NextResponse.json(
      { error: "Missing countryId parameter" },
      { status: 400 }
    );
  }

  try {
    const response = await (await client())
      .request("stateBasedOnCountry")
      .query({ countryCode: countryId })
      .execute();
    return NextResponse.json(response);
  } catch (error) {
    console.error(`Failed to fetch states:`, error);
    return NextResponse.json(
      { error: "Failed to fetch states" },
      { status: 500 }
    );
  }
}
