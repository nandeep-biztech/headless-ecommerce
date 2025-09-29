/**
 * Translation Module - Main Entry Point
 *
 * A comprehensive translation management system with:
 * - Dynamic dictionary loading
 * - Smart caching
 * - API endpoints
 * - Utility functions
 * - Type safety
 */

// Core module
export { TranslationModule } from "./core/TranslationModule";

// Types
export type { Dictionary, Dictionaries } from "./types";

// Additional utilities
export {
  getDictionary as getDictionaryWithLocale,
  getLocaleDictionary,
} from "./utils/dictionaries";
export {
  updateLocaleDictionaries as updateDictionariesFromAPI,
  getTranslationData,
} from "./utils/translationUpdater";

// Module configuration
export const TRANSLATION_CONFIG = {
  CACHE_DURATION: 24 * 60 * 60 * 1000, // 24 hours
  DICTIONARIES_PATH: "src/app/dictionaries",
  API_BASE_PATH: "/api/dictionary",
} as const;

// Import TranslationModule for backward compatibility
import { WidgetAPI } from "headless-api-wrapper-types";
import { TranslationModule } from "./core/TranslationModule";

// Backward compatibility exports
export const getDictionary = (locale: string) =>
  TranslationModule.getDictionary(locale);
export const clearDictionaryCache = (locale?: string) =>
  TranslationModule.clearCache(locale);
export const forceRefreshDictionary = (locale: string) =>
  TranslationModule.forceRefresh(locale);
export const updateLocaleDictionaries = (
  data: WidgetAPI.LanguageTranslationResponse["data"]
) => TranslationModule.updateDictionaries(data);
