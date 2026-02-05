import { cookies } from "next/headers";
import { Store } from "@/types/common.types";
import { getStoreConfigurations } from "@/utils/helpers";
import { TranslationModule } from "../core/TranslationModule";
import { Dictionaries, Dictionary } from "headless-api-wrapper-types";

// Parse STORE_DETAILS to get available locales
const getAvailableLocales = (): string[] => {
  try {
    const storeDetails = getStoreConfigurations() ?? [];
    const locales = storeDetails.map(
      (store: Store) => store.localeCode as string
    );

    // Remove duplicates and ensure we have at least one locale
    const uniqueLocales = [...new Set(locales)] as string[];
    return uniqueLocales;
  } catch (error) {
    console.error("Error parsing STORE_DETAILS:", error);
    return [];
  }
};

// Generate dynamic dictionaries object using translation module
const generateDictionaries = (): Dictionaries => {
  const locales = getAvailableLocales();
  const dictionaries: Dictionaries = {};

  locales.forEach((locale) => {
    dictionaries[locale] = () => TranslationModule.getDictionary(locale);
  });

  return dictionaries;
};

const dictionaries = generateDictionaries();

export const getDictionary = async (locale: string): Promise<Dictionary> => {
  const dictionary = dictionaries[locale];
  if (!dictionary) {
    console.error(`Dictionary for locale "${locale}" not found`);
    return TranslationModule.getDictionary("fallback"); // Fallback to fallback.json
  }

  return dictionary();
};

export const getLocaleDictionary = async (): Promise<Dictionary> => {
  const currentLocale = (await cookies()).get("CURRENT_LOCALE")?.value ?? "en";
  const dictionary = await getDictionary(currentLocale);

  return dictionary;
};
