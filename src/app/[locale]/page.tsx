import React from "react";
import { cookies } from "next/headers";
import { getLocaleDictionary } from "@/utils/dictionaries";
import TimeZones from "@/components/TimeZones";
import CheckingAPIData from "@/components/CheckingAPIData";

interface Props {
	params: { locale: string };
}

const LocalCheckingPage = async ({ params: { locale } }: Props) => {
	// Access cookies on the server
	const cookieStore = cookies();

	// Retrieve specific cookie values
	const currentLocale = cookieStore.get("CURRENT_LOCALE")?.value || "en";
	const storeDetails = cookieStore.get("STORE_DETAILS")?.value || "Not Set";

	const dict = await getLocaleDictionary();

	// Parse store details if needed (since it's stored as JSON)
	const parsedStoreDetails =
		storeDetails !== "Not Set" ? JSON.parse(storeDetails) : null;

	return (
		<>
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
			<TimeZones />
			<CheckingAPIData />
		</>
	);
};

export default LocalCheckingPage;
