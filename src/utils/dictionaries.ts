import { cookies } from "next/headers";

type Dictionary = {
	[K: string]: {
	  [K: string]: string;
	};
  };

type Dictionaries = {
	[key: string]: () => Promise<Dictionary>;
};

const dictionaries: Dictionaries = {
	en: () =>
		import("../app/dictionaries/en.json").then((module) => module.default),
	fr: () =>
		import("../app/dictionaries/fr.json").then((module) => module.default),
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
	const currentLocale = cookies().get("CURRENT_LOCALE")?.value ?? "en";
	const dictionary = await getDictionary(currentLocale);

	return dictionary;
};
