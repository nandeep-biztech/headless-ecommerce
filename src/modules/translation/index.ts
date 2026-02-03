/**
 * Translation Module - Main Entry Point
 *
 * A comprehensive translation management system with:
 * - Dynamic dictionary loading
 * - API endpoints
 * - Utility functions
 * - Type safety
 */

// Core module
export { TranslationModule } from "./core/TranslationModule";

// Additional utilities
export {
  getDictionary as getDictionaryWithLocale,
  getLocaleDictionary,
} from "./utils/dictionaries";
export {
  updateLocaleDictionaries as updateDictionariesFromAPI,
  getTranslationData,
} from "./utils/translationUpdater";


// Backward compatibility exports
import { WidgetAPI } from "headless-api-wrapper-types";
import { TranslationModule } from "./core/TranslationModule";
export const getDictionary = (locale: string) =>
  TranslationModule.getDictionary(locale);
export const forceRefreshDictionary = (locale: string) =>
  TranslationModule.forceRefresh(locale);
export const updateLocaleDictionaries = (
  data: WidgetAPI.LanguageTranslationResponse["data"]
) => TranslationModule.updateDictionaries(data);
