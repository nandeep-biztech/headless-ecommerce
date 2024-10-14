import React from "react";
import { cookies } from "next/headers";
import { getDictionary } from "../dictionaries/dictionaries";

interface Props {
	params: { locale: string };
}

const LocalCheckingPage = async ({ params: { locale } }: Props) => {
	// Access cookies on the server
	const cookieStore = cookies();

	// Retrieve specific cookie values
	console.log(cookieStore.get("CURRENT_LOCALE"), "gautam");
	const currentLocale = cookieStore.get("CURRENT_LOCALE")?.value || "en";
	const storeDetails = cookieStore.get("STORE_DETAILS")?.value || "Not Set";

	console.log(currentLocale, "currentLocale Gautam");
	const dict = await getDictionary(currentLocale);

	// Parse store details if needed (since it's stored as JSON)
	const parsedStoreDetails =
		storeDetails !== "Not Set" ? JSON.parse(storeDetails) : null;

	return (
		<div>
			<div>Current Locale (from URL params): {locale}</div>
			<div>Current Locale (from Cookies): {currentLocale}</div>
			<div>
				Store Details (from Cookies):{" "}
				{parsedStoreDetails
					? JSON.stringify(parsedStoreDetails)
					: "No Store Details"}
			</div>
			<button>{dict.products.cart}</button>
		</div>
	);
};

export default LocalCheckingPage;
