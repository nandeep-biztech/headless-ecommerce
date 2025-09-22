import ProductListLayout from "@/components/ProductList/ProductListLayout";
import { getLocaleDictionary } from "@/modules/translation";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { SearchParams } from "@/types/productList.types";
import { getCurrentStoreURL } from "@/utils/store";
import Blog from "@/components/Blog";

type SearchPageProps = {
  searchParams: Promise<SearchParams>;
};

export async function generateMetadata(
  props: SearchPageProps
): Promise<Metadata> {
  const searchParams = await props.searchParams;
  const lDic = await getLocaleDictionary();

  const title = searchParams.searchText
    ? `${lDic.messages.search.searchResultsFor} "${searchParams.searchText}"`
    : lDic.messages.search.searchResults;

  return {
    title: title,
    description: title,
    keywords: title,
  };
}

const CatalogSearchPage = async (props: SearchPageProps) => {
  const searchParams = await props.searchParams;
  const lDic = await getLocaleDictionary();
  const storeURL = await getCurrentStoreURL();

  if (!searchParams.searchText) {
    redirect(`/${storeURL}`);
  }

  const title = searchParams.searchText
    ? `${lDic.messages.search.searchResultsFor} "${searchParams.searchText}"`
    : lDic.messages.search.searchResults;

  return (
    <>
      <ProductListLayout
        breadcrumbItems={[
          { label: lDic.general.home, href: `${storeURL}` },
          { label: title },
        ]}
        isSearchPage={true}
      />
      <Blog containerClass="container-small" />
    </>
  );
};

export default CatalogSearchPage;
