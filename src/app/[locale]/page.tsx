import React from "react";
import { cookies } from "next/headers";

interface Props {
	params: { locale: string };
}

const LocalCheckingPage = ({ params: { locale } }: Props) => {
	// Access cookies on the server
	const cookieStore = cookies();

	// Retrieve specific cookie values
	const currentLocale = cookieStore.get("CURRENT_LOCALE")?.value || "Not Set";
	const storeDetails = cookieStore.get("STORE_DETAILS")?.value || "Not Set";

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
		</div>
	);
};

export default LocalCheckingPage;
