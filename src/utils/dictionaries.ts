import { Dictionaries, Dictionary } from "@/app/dictionaries/types";
import { cookies } from "next/headers";

const dictionaries: Dictionaries = {
  en: () =>
    import("../app/dictionaries/en.json").then((module) => module.default),
  fr: () =>
    import("../app/dictionaries/fr.json").then((module) => module.default),
  it: () =>
    import("../app/dictionaries/it.json").then((module) => module.default),
};

export const getDictionary = async (locale: string): Promise<Dictionary> => {
  const dictionary = dictionaries[locale];
  if (!dictionary) {
    console.warn(`Dictionary for locale "${locale}" not found`);

    return dictionaries["en"]();
  }

  return dictionary();
};

export const getLocaleDictionary = async (): Promise<Dictionary> => {
  const currentLocale = (await cookies()).get("CURRENT_LOCALE")?.value ?? "en";
  const dictionary = await getDictionary(currentLocale);

  return dictionary;
};
