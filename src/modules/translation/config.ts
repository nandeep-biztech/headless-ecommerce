/**
 * Translation Module Configuration
 */

export interface TranslationConfig {
  // Cache settings
  cacheDuration: number;

  // File paths
  dictionariesPath: string;
  apiBasePath: string;

  // Features
  enableCache: boolean;
  enableFallback: boolean;
  enableLogging: boolean;

  // API settings
  enableApiEndpoints: boolean;
  enableCacheManagement: boolean;
}

export const DEFAULT_TRANSLATION_CONFIG: TranslationConfig = {
  // Cache settings
  cacheDuration: 24 * 60 * 60 * 1000, // 24 hours

  // File paths
  dictionariesPath: "src/app/dictionaries",
  apiBasePath: "/api/dictionary",

  // Features
  enableCache: true,
  enableFallback: true,
  enableLogging: true,

  // API settings
  enableApiEndpoints: true,
  enableCacheManagement: true,
};

/**
 * Get configuration with environment overrides
 */
export const getTranslationConfig = (): TranslationConfig => {
  return {
    ...DEFAULT_TRANSLATION_CONFIG,
    // Override with environment variables if needed
    cacheDuration: process.env.TRANSLATION_CACHE_DURATION
      ? parseInt(process.env.TRANSLATION_CACHE_DURATION)
      : DEFAULT_TRANSLATION_CONFIG.cacheDuration,
    enableLogging: process.env.TRANSLATION_LOGGING !== "false",
  };
};
