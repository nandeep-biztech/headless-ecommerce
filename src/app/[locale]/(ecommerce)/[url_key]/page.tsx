import { fetchCategoryDetails } from "@/actions/categories";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { Metadata } from "next";
import React from "react";

export async function generateMetadata({
  params,
}: {
  params: { url_key: string };
}): Promise<Metadata> {
  const lDic = await getLocaleDictionary();
  const { data } = await fetchCategoryDetails({ categoryUrl: params.url_key });

  if (!data?.categoryDetail) {
    return {
      title: lDic.general.comingSoon,
      description: lDic.messages.search.searchNoResults,
    };
  }

  return {
    title: data?.categoryDetail?.metaTitle ?? data?.categoryDetail?.name,
    description: data?.categoryDetail?.metaDescription ?? "",
    keywords: data?.categoryDetail?.metaKeywords ?? "",
  };
}

const ProductListPage = () => {
  return <div>ProductListPage</div>;
};

export default ProductListPage;
