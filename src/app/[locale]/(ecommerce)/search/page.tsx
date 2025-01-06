import {
  fetchCategoryProducts,
  fetchProductFilterPanel,
} from "@/actions/products";
import Blog from "@/components/Blog";
import FrequentlyAskedQuestions from "@/components/FrequentlyAskedQuestions";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import { Metadata } from "next";
import ProductListLayout from "@/components/ProductList/ProductListLayout";
import { redirect } from "next/navigation";
import React from "react";
import ProductListSkeleton from "@/components/ProductList/ProductListSkeleton";
import FrequentlyAskedQuestionsSkeleton from "@/components/FrequentlyAskedQuestionsSkeleton";
import BlogSkeleton from "@/components/BlogSkeleton";
import { getCookie } from "@/utils/cookies";

type SearchPageProps = Readonly<{
  searchParams: {
    view?: "grid" | "list";
    searchText?: string;
    pageNumber?: number;
    sortableAttribute?: string;
    sortOrder?: string;
    filters?: Record<string, (string | number[])[]>;
  };
}>;

export async function generateMetadata({
  searchParams: { searchText },
}: SearchPageProps): Promise<Metadata> {
  const lDic = await getLocaleDictionary();

  const title = searchText
    ? `${lDic.messages.search.searchResultsFor} "${searchText}"`
    : lDic.messages.search.searchResults;

  return {
    title: title,
    description: title,
    keywords: title,
  };
}

const CatalogSearchPage = async ({
  searchParams: {
    view = "grid",
    searchText = "",
    pageNumber = 1,
    sortableAttribute,
    sortOrder,
    filters,
  },
}: SearchPageProps) => {
  const lDic = await getLocaleDictionary();
  const locale = getCookie("CURRENT_LOCALE") ?? process.env.DEFAULT_LOCALE;

  if (!searchText) {
    redirect(`/${locale}`);
  }

  const title = searchText
    ? `${lDic.messages.search.searchResultsFor} "${searchText}"`
    : lDic.messages.search.searchResults;

  const [filterPanelResponse, productsResponse] = await Promise.all([
    fetchProductFilterPanel({ searchText }),
    fetchCategoryProducts({
      searchText,
      pageNumber,
      sortableAttribute,
      sortOrder,
    }),
  ]);

  const products = productsResponse?.data?.products ?? [];
  const pagination =
    productsResponse?.data?.pagination ?? ({} as ProductAPI.Pagination);

  return (
    <React.Suspense
      fallback={
        <>
          <ProductListSkeleton view={view ?? "grid"} />
          <FrequentlyAskedQuestionsSkeleton />
          <BlogSkeleton containerClass="container-small" />
        </>
      }
    >
      <ProductListLayout
        localization={lDic}
        searchParams={{
          view,
          searchText,
          pageNumber,
          sortableAttribute,
          sortOrder,
          filters,
        }}
        filterPanel={filterPanelResponse}
        products={products}
        pagination={pagination ?? ({} as ProductAPI.Pagination)}
        breadcrumbItems={[
          { label: lDic.general.home, href: `/${locale}` },
          { label: title, href: "" },
        ]}
        categoryDetail={{} as CategoryAPI.CategoryDetail}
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
    </React.Suspense>
  );
};

export default CatalogSearchPage;
