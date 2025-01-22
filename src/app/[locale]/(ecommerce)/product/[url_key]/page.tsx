// "use client";
import React from "react";
import ProductDetails from "./ProductDetails";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { fetchProductDetail } from "@/actions/productDetails";

const Detail = async ({params}: { params: { url_key: string }}) => {
	const lDic = await getLocaleDictionary();
	const productData = await fetchProductDetail({sku: params.url_key});
	
	if (!productData) {
		// Handle the null case appropriately, e.g., redirect or show error
		return <div>Product not found</div>;
	}

	return (
		<ProductDetails
			localization={{
				inStock: lDic.products.inStock,
				outOfStock: lDic.products.outOfStock,
				customerReviews: lDic.general.customerReviews
			}}
			productDetail={productData} />
	);
};

export default Detail;
