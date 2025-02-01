import { NextResponse } from "next/server";
import client from "@/lib/apiClient";

export async function GET() {
  const response = await (await client()).request("getCountryList").execute();
  return NextResponse.json(response);
}
