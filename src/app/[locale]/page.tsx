import React from "react";
import { cookies } from "next/headers";
import { getLocaleDictionary } from "@/utils/dictionaries";
import TimeZones from "@/components/TimeZones";
import CheckingAPIData from "@/components/CheckingAPIData";
import RenderDangerouslyHTML from "@/components/RenderDangerouslyHTML";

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

	const htmlToRender =
		'<div class="flex p-10" data-title="Aprons">' +
		"<div>" +
		'<img src="https://demostore-byipod.printxpand.com/media/resized/1920/Brushyourideas/Image/Slider/Frame_7401_1_.png" alt="">' +
		"</div>" +
		"<span>Discover New Collection</span>" +
		"<h1>New Apparel Collection</h1>" +
		"<p>Shop today and get 20% discount</p>" +
		"<div>" +
		'<a class="btn-style" href="https://standalonem2.brushyourideas.com/productdesigner/index/index/id/35/template/NDI= ">Shop now<i class="fa fa-arrow-right"></i></a>' +
		"</div>" +
		"</div>" +
		"</div>" +
		"</div>" +
		"</div>" +
		"</div>";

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
			<RenderDangerouslyHTML html={htmlToRender} />
		</>
	);
};

export default LocalCheckingPage;
