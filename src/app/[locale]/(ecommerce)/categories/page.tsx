import React from "react";
import { getLocaleDictionary } from "@/utils/dictionaries";

const CategoryListing = async () => {
	const lDic = await getLocaleDictionary();
	return <div>{lDic.products.categoryList} </div>;
};

export default CategoryListing;
