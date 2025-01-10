import Blog from "@/components/Blog";
import FrequentlyAskedQuestions from "@/components/FrequentlyAskedQuestions";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCookie } from "@/utils/cookies";
import { SearchParams } from "@/types/productList.types";
import ProductListLayout from "@/components/ProductList/ProductListLayout";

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
  const locale = getCookie("CURRENT_LOCALE") ?? process.env.DEFAULT_LOCALE;

  if (!searchParams.searchText) {
    redirect(`/${locale}`);
  }

  const title = searchParams.searchText
    ? `${lDic.messages.search.searchResultsFor} "${searchParams.searchText}"`
    : lDic.messages.search.searchResults;

  return (
    <>
      <ProductListLayout
        breadcrumbItems={[
          { label: lDic.general.home, href: `/${locale}` },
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
