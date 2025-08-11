import { WidgetAPI } from "headless-api-wrapper-types";
import { TranslationModule } from "../core/TranslationModule";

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

    // Use the translation module to update dictionaries
    if (translationData) {
      await TranslationModule.updateDictionaries(translationData);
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
