// "use client";
import React from "react";
import ProductDetails from "./ProductDetails";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { fetchProductDetail } from "@/actions/productDetails";

const Detail = async ({params}: { params: { url_key: string }}) => {
	const lDic = await getLocaleDictionary();
	const productData = await fetchProductDetail({sku: params.url_key}) ?? {};

	return (
		<ProductDetails
			params={{sku: params.url_key}}
			localization={{
				inStock: lDic.products.inStock,
				outOfStock: lDic.products.outOfStock,
				customerReviews: lDic.general.customerReviews
			}}
			productDetail={productData} />
	);
};

export default Detail;
