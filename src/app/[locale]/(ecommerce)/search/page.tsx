import Blog from "@/components/Blog";
import FrequentlyAskedQuestions from "@/components/FrequentlyAskedQuestions";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { SearchParams } from "@/types/productList.types";
import ProductListLayout from "@/components/ProductList/ProductListLayout";
import { getCurrentStoreURL } from "@/utils/helpers";

type SearchPageProps = {
  searchParams: SearchParams;
};

export async function generateMetadata({
  searchParams,
}: SearchPageProps): Promise<Metadata> {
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

const CatalogSearchPage = async ({ searchParams }: SearchPageProps) => {
  const lDic = await getLocaleDictionary();
  const storeURL = getCurrentStoreURL();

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
          { label: title, href: "" },
        ]}
        localization={lDic}
        isSearchPage={true}
      />
      <FrequentlyAskedQuestions />
      <Blog
        localization={{
          blogs: lDic.general.blogs,
          categories: lDic.general.categories,
          readMore: lDic.general.readMore,
          viewAllBlogs: lDic.general.viewAllBlogs,
        }}
        containerClass="container-small"
      />
    </>
  );
};

export default CatalogSearchPage;
