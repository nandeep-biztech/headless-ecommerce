import dynamic from "next/dynamic";
import ProductListLayout from "@/components/ProductList/ProductListLayout";
import { getLocaleDictionary } from "@/modules/translation";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { SearchParams } from "@/types/productList.types";
import { Suspense } from "react";
import BlogSkeleton from "@/components/BlogSkeleton";
import { getCurrentStoreURL } from "@/utils/store";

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

const Blog = dynamic(() => import("@/components/Blog"), {
  loading: () => <BlogSkeleton containerClass="container-small" />,
});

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
      <Suspense fallback={<BlogSkeleton containerClass="container-small" />}>
        <Blog containerClass="container-small" />
      </Suspense>
    </>
  );
};

export default CatalogSearchPage;
