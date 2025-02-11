import React from "react";
import ProductDetails from "./ProductDetails";

const Detail = async ({params}: { params: { url_key: string }}) => {

	return (
		<ProductDetails
			productSku={params.url_key}
		/>
	);
};

export default Detail;
