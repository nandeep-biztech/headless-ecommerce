import { cookies } from "next/headers";

const dictionaries = {
	en: () =>
		import("../app/dictionaries/en.json").then((module) => module.default),
	fr: () =>
		import("../app/dictionaries/fr.json").then((module) => module.default),
};

export const getDictionary = async (locale) => dictionaries[locale]();

export const getLocaleDictionary = async () => {
	const currentLocale = cookies().get("CURRENT_LOCALE")?.value || "en";
	const dictionary = await getDictionary(currentLocale);

	return dictionary;
};
