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
import { SearchParams } from "@/types/productList.types";
import ProductListService from "@/services/ProductListService";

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

  const filters = ProductListService.parseFilterParams(searchParams);
  const filterCriteria = ProductListService.generateFilterCriteria(filters);
  const [filterPanelResponse, productsResponse] =
    await ProductListService.fetchFilteredData(searchParams, filterCriteria);
  const products = productsResponse?.data?.products ?? [];
  const pagination =
    productsResponse?.data?.pagination ?? ({} as ProductAPI.Pagination);

  return (
    <React.Suspense
      fallback={
        <>
          <ProductListSkeleton view={searchParams.view ?? "grid"} />
          <FrequentlyAskedQuestionsSkeleton />
          <BlogSkeleton containerClass="container-small" />
        </>
      }
    >
      <ProductListLayout
        localization={lDic}
        searchParams={{
          view: searchParams.view,
          searchText: searchParams.searchText,
          pageNumber: searchParams.pageNumber,
          sortableAttribute: searchParams.sortableAttribute,
          sortOrder: searchParams.sortOrder,
          filters: searchParams.filters,
        }}
        filterPanel={filterPanelResponse}
        products={products}
        pagination={pagination}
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
