import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { Dictionary } from "@/modules/translation/types";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ locale: string }> }
) {
  try {
    const { locale } = await params;

    // Read from app dictionaries folder
    const dictionariesPath = path.join(process.cwd(), "src/app/dictionaries");
    console.log("dictionariesPath", dictionariesPath);
    const filePath = path.join(dictionariesPath, `${locale}.json`);
    console.log("filePath", filePath);

    const fileContent = await fs.readFile(filePath, "utf-8");
    const dictionary = JSON.parse(fileContent) as Dictionary;

    return NextResponse.json(dictionary);
  } catch (error) {
    console.error("Error fetching dictionary:", error);

    // Try fallback
    try {
      const fallbackPath = path.join(
        process.cwd(),
        "src/app/dictionaries/fallback.json"
      );
      const fallbackContent = await fs.readFile(fallbackPath, "utf-8");
      const fallbackDictionary = JSON.parse(fallbackContent) as Dictionary;
      return NextResponse.json(fallbackDictionary);
    } catch (fallbackError) {
      console.error("Error reading fallback dictionary:", fallbackError);
      return NextResponse.json(
        { error: "Dictionary not found" },
        { status: 404 }
      );
    }
  }
}
