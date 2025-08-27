import { NextRequest, NextResponse } from "next/server";
import { TranslationModule } from "@/modules/translation";

export async function GET() {
  try {
    const stats = TranslationModule.getCacheStats();
    return NextResponse.json({
      success: true,
      stats,
    });
  } catch (error) {
    console.error("Error getting cache stats:", error);
    return NextResponse.json(
      { error: "Failed to get cache stats" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { locale } = await request.json();

    if (locale) {
      // Clear specific locale cache
      TranslationModule.clearCache(locale);
      return NextResponse.json({
        success: true,
        message: `Cache cleared for locale '${locale}'`,
      });
    } else {
      // Clear all cache
      TranslationModule.clearCache();
      return NextResponse.json({
        success: true,
        message: "All cache cleared",
      });
    }
  } catch (error) {
    console.error("Error clearing cache:", error);
    return NextResponse.json(
      { error: "Failed to clear cache" },
      { status: 500 }
    );
  }
}
