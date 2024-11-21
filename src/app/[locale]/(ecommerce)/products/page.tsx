import { getLocaleDictionary } from "@/utils/dictionaries";
import React from "react";

const ProductList = async () => {
	const lDic = await getLocaleDictionary();
	return <div>{lDic.products.productList} </div>;
};

export default ProductList;
