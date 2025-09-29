import { Dictionary } from "../types";
import fs from "fs/promises";
import { WidgetAPI } from "headless-api-wrapper-types";
import path from "path";

// Cache for dictionary data
const dictionaryCache = new Map<
  string,
  { data: Dictionary; timestamp: number }
>();
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

// Configuration
const DICTIONARIES_PATH = path.join(process.cwd(), "src/app/dictionaries");

/**
 * Core Translation Module - Unified translation management
 */
export class TranslationModule {
  /**
   * Get dictionary for a specific locale
   */
  static async getDictionary(locale: string): Promise<Dictionary> {
    const now = Date.now();
    const cached = dictionaryCache.get(locale);

    // Return cached data if still valid
    if (cached && now - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }

    try {
      // Check if we're in a browser environment
      const isBrowser = typeof window !== "undefined";

      if (isBrowser) {
        // Client-side: use fetch with relative URL
        const response = await fetch(`/api/dictionary/${locale}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch dictionary: ${response.statusText}`);
        }

        const dictionary = await response.json();

        // Cache the result
        dictionaryCache.set(locale, {
          data: dictionary,
          timestamp: now,
        });

        return dictionary;
      } else {
        // Server-side: read directly from file system
        const filePath = path.join(DICTIONARIES_PATH, `${locale}.json`);

        const fileContent = await fs.readFile(filePath, "utf-8");
        const dictionary = JSON.parse(fileContent) as Dictionary;

        // Cache the result
        dictionaryCache.set(locale, {
          data: dictionary,
          timestamp: now,
        });

        return dictionary;
      }
    } catch (error) {
      console.error(`Error fetching dictionary for locale ${locale}:`, error);

      // Return cached data if available, even if expired
      if (cached) {
        return cached.data;
      }

      // Try fallback
      try {
        const isBrowser = typeof window !== "undefined";

        if (isBrowser) {
          const fallbackResponse = await fetch("/api/dictionary/fallback");
          if (fallbackResponse.ok) {
            const fallbackDictionary = await fallbackResponse.json();
            dictionaryCache.set(locale, {
              data: fallbackDictionary,
              timestamp: now,
            });
            return fallbackDictionary;
          }
        } else {
          // Server-side fallback
          const fallbackPath = path.join(DICTIONARIES_PATH, "fallback.json");
          const fallbackContent = await fs.readFile(fallbackPath, "utf-8");
          const fallbackDictionary = JSON.parse(fallbackContent) as Dictionary;

          dictionaryCache.set(locale, {
            data: fallbackDictionary,
            timestamp: now,
          });
          return fallbackDictionary;
        }
      } catch (fallbackError) {
        console.error("Error fetching fallback dictionary:", fallbackError);
      }

      // Return empty dictionary as last resort
      return {} as Dictionary;
    }
  }

  /**
   * Clear dictionary cache
   */
  static clearCache(locale?: string): void {
    if (locale) {
      dictionaryCache.delete(locale);
    } else {
      dictionaryCache.clear();
    }
  }

  /**
   * Force refresh dictionary for a locale
   */
  static async forceRefresh(locale: string): Promise<Dictionary> {
    this.clearCache(locale);
    return this.getDictionary(locale);
  }

  /**
   * Update dictionary files from translation data
   */
  static async updateDictionaries(
    translationData: WidgetAPI.LanguageTranslationResponse["data"]
  ): Promise<void> {
    try {
      // Ensure the dictionaries directory exists
      await fs.mkdir(DICTIONARIES_PATH, { recursive: true });

      // Check if translationData has the expected structure
      if (!translationData || typeof translationData !== "object") {
        console.error("Invalid translation data structure");
        return;
      }

      // Update each locale file
      for (const [locale, translations] of Object.entries(translationData)) {
        if (typeof translations === "object" && translations !== null) {
          const filePath = path.join(DICTIONARIES_PATH, `${locale}.json`);
          await fs.writeFile(filePath, JSON.stringify(translations, null, 2));

          // Clear cache for this locale to ensure fresh data is loaded
          this.clearCache(locale);
        }
      }
    } catch (error) {
      console.error("❌ Error updating dictionaries:", error);
    }
  }

  /**
   * Get all available dictionary files
   */
  static async getAvailableLocales(): Promise<string[]> {
    try {
      const files = await fs.readdir(DICTIONARIES_PATH);
      return files
        .filter((file) => file.endsWith(".json") && file !== "fallback.json")
        .map((file) => file.replace(".json", ""));
    } catch (error) {
      console.error("Error reading available locales:", error);
      return [];
    }
  }

  /**
   * Check if a dictionary file exists
   */
  static async hasDictionary(locale: string): Promise<boolean> {
    try {
      const filePath = path.join(DICTIONARIES_PATH, `${locale}.json`);
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get cache statistics
   */
  static getCacheStats(): {
    size: number;
    locales: string[];
    oldestEntry: number | null;
    newestEntry: number | null;
  } {
    const locales = Array.from(dictionaryCache.keys());
    const timestamps = Array.from(dictionaryCache.values()).map(
      (entry) => entry.timestamp
    );

    return {
      size: dictionaryCache.size,
      locales,
      oldestEntry: timestamps.length > 0 ? Math.min(...timestamps) : null,
      newestEntry: timestamps.length > 0 ? Math.max(...timestamps) : null,
    };
  }
}
