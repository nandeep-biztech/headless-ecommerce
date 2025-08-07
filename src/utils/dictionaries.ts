import { Dictionaries, Dictionary } from "@/app/dictionaries/types";
import { cookies } from "next/headers";

type Store = {
  localeCode: string;
  url: string;
  storeId: number;
  withCode: boolean;
};

// Parse STORE_DETAILS to get available locales
const getAvailableLocales = (): string[] => {
  try {
    const storeDetails = process.env.STORE_DETAILS;
    if (!storeDetails) {
      console.error("STORE_DETAILS not found");
      return [];
    }

    const stores = JSON.parse(storeDetails);
    const locales = stores.map((store: Store) => store.localeCode as string);

    // Remove duplicates and ensure we have at least one locale
    const uniqueLocales = [...new Set(locales)] as string[];
    return uniqueLocales;
  } catch (error) {
    console.error("Error parsing STORE_DETAILS:", error);
    return [];
  }
};

// Generate dynamic dictionaries object
const generateDictionaries = (): Dictionaries => {
  const locales = getAvailableLocales();
  const dictionaries: Dictionaries = {};

  locales.forEach((locale) => {
    dictionaries[locale] = () =>
      import(`../app/dictionaries/${locale}.json`)
        .then((module) => module.default)
        .catch(async () => {
          // If locale file doesn't exist, try fallback
          const fallback = await import(`../app/dictionaries/fallback.json`);
          return fallback.default as Dictionary;
        });
  });

  return dictionaries;
};

const dictionaries = generateDictionaries();

export const getDictionary = async (locale: string): Promise<Dictionary> => {
  const dictionary = dictionaries[locale];
  if (!dictionary) {
    console.error(`Dictionary for locale "${locale}" not found`);
    const fallback = await import(`../app/dictionaries/fallback.json`);
    return fallback.default as Dictionary;
  }

  return dictionary();
};

export const getLocaleDictionary = async (): Promise<Dictionary> => {
  const currentLocale = (await cookies()).get("CURRENT_LOCALE")?.value ?? "en";
  const dictionary = await getDictionary(currentLocale);

  return dictionary;
};
