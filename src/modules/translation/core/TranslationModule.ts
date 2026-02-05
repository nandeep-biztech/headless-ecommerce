import fs from "fs/promises";
import { Dictionary, WidgetAPI } from "headless-api-wrapper-types";
import path from "path";

// Configuration
const DICTIONARIES_PATH = path.join(process.cwd(), "src/app/dictionaries");

/**
 * Core Translation Module - Unified translation management
 */
export class TranslationModule {
  /**
   * Get dictionary for a specific locale
   * Always reads fresh from filesystem - no caching
   */
  static async getDictionary(locale: string): Promise<Dictionary> {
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
        return dictionary;
      } else {
        // Server-side: read directly from file system
        const filePath = path.join(DICTIONARIES_PATH, `${locale}.json`);

        const fileContent = await fs.readFile(filePath, "utf-8");
        const dictionary = JSON.parse(fileContent) as Dictionary;

        return dictionary;
      }
    } catch (error) {
      console.error(`Error fetching dictionary for locale ${locale}:`, error);

      // Try fallback
      try {
        const isBrowser = typeof window !== "undefined";

        if (isBrowser) {
          const fallbackResponse = await fetch("/api/dictionary/fallback");
          if (fallbackResponse.ok) {
            const fallbackDictionary = await fallbackResponse.json();
            return fallbackDictionary;
          }
        } else {
          // Server-side fallback
          const fallbackPath = path.join(DICTIONARIES_PATH, "fallback.json");
          const fallbackContent = await fs.readFile(fallbackPath, "utf-8");
          const fallbackDictionary = JSON.parse(fallbackContent) as Dictionary;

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
   * Force refresh dictionary for a locale
   * Since cache is removed, this just calls getDictionary
   */
  static async forceRefresh(locale: string): Promise<Dictionary> {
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
          // No cache to clear - dictionaries are always read fresh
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
   * @deprecated Cache has been removed - always returns empty stats
   */
  static getCacheStats(): {
    size: number;
    locales: string[];
    oldestEntry: number | null;
    newestEntry: number | null;
  } {
    // Return empty stats since cache has been removed
    return {
      size: 0,
      locales: [],
      oldestEntry: null,
      newestEntry: null,
    };
  }
}
