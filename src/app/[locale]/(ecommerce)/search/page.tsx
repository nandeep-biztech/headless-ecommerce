import dynamic from "next/dynamic";
import ProductListLayout from "@/components/ProductList/ProductListLayout";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { SearchParams } from "@/types/productList.types";
import { getCurrentStoreURL } from "@/utils/helpers";
import { Suspense } from "react";
import FrequentlyAskedQuestionsSkeleton from "@/components/FrequentlyAskedQuestionsSkeleton";
import BlogSkeleton from "@/components/BlogSkeleton";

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

// Lazy load components
const FrequentlyAskedQuestions = dynamic(
  () => import("@/components/FrequentlyAskedQuestions"),
  { ssr: false, loading: () => <FrequentlyAskedQuestionsSkeleton /> }
);

const Blog = dynamic(() => import("@/components/Blog"), {
  ssr: false,
  loading: () => <BlogSkeleton containerClass="container-small" />,
});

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
      <Suspense fallback={<FrequentlyAskedQuestionsSkeleton />}>
        <FrequentlyAskedQuestions />
      </Suspense>
      <Suspense fallback={<BlogSkeleton containerClass="container-small" />}>
        <Blog
          localization={{
            blogs: lDic.general.blogs,
            categories: lDic.general.categories,
            readMore: lDic.general.readMore,
            viewAllBlogs: lDic.general.viewAllBlogs,
          }}
          containerClass="container-small"
        />
      </Suspense>
    </>
  );
};

export default CatalogSearchPage;
