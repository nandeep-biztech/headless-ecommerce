import fs from "fs/promises";
import { WidgetAPI } from "headless-api-wrapper-types";
import path from "path";

let lastUpdateTime = 0;
const UPDATE_INTERVAL = 24 * 60 * 60 * 1000; // 24 hours

export const updateLocaleDictionaries = async (
  translationData: WidgetAPI.LanguageTranslationResponse["data"],
  force: boolean = false
): Promise<void> => {
  try {
    const now = Date.now();

    // Skip if not forced and recently updated
    if (!force && now - lastUpdateTime < UPDATE_INTERVAL) {
      return;
    }

    // Use the same path as the existing dictionary imports
    const dictionariesPath = path.join(process.cwd(), "src/app/dictionaries");

    // Ensure the dictionaries directory exists
    await fs.mkdir(dictionariesPath, { recursive: true });

    // Check if translationData has the expected structure
    if (!translationData || typeof translationData !== "object") {
      console.error("Invalid translation data structure");
      return;
    }

    // Update each locale file
    for (const [locale, translations] of Object.entries(translationData)) {
      if (typeof translations === "object" && translations !== null) {
        const filePath = path.join(dictionariesPath, `${locale}.json`);
        await fs.writeFile(filePath, JSON.stringify(translations, null, 2));
      }
    }

    lastUpdateTime = now;
  } catch (error) {
    console.error("❌ Error updating locale dictionaries:", error);
  }
};

export const getTranslationData = async (): Promise<
  WidgetAPI.LanguageTranslationResponse["data"]
> => {
  try {
    const { fetchTranslation } = await import("@/actions/translation");
    const response = await fetchTranslation();

    if (response.status === "success" && response.data) {
      return response.data;
    } else {
      console.error("Failed to fetch translation data:", response);
      return {} as WidgetAPI.LanguageTranslationResponse["data"];
    }
  } catch (error) {
    console.error("Error fetching translation data:", error);
    return {} as WidgetAPI.LanguageTranslationResponse["data"];
  }
};
