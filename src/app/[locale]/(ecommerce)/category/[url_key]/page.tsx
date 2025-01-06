import { getLocaleDictionary } from "@/utils/dictionaries";
import { fetchCategoryDetails } from "@/actions/categories";
import { Metadata } from "next";
import { getCookie } from "@/utils/cookies";
import React from "react";
import ProductListSkeleton from "@/components/ProductList/ProductListSkeleton";
import FrequentlyAskedQuestionsSkeleton from "@/components/FrequentlyAskedQuestionsSkeleton";
import BlogSkeleton from "@/components/BlogSkeleton";
import ProductListLayout from "@/components/ProductList/ProductListLayout";
import FrequentlyAskedQuestions from "@/components/FrequentlyAskedQuestions";
import Blog from "@/components/Blog";
import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import {
  fetchCategoryProducts,
  fetchProductFilterPanel,
} from "@/actions/products";

type CategoryPageProps = Readonly<{
  params: {
    url_key: string;
  };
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
  params,
}: CategoryPageProps): Promise<Metadata> {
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

const CategoryPage = async ({
  params: { url_key },
  searchParams: {
    view = "grid",
    searchText = "",
    pageNumber = 1,
    sortableAttribute,
    sortOrder,
    filters,
  },
}: CategoryPageProps) => {
  const lDic = await getLocaleDictionary();
  const locale = getCookie("CURRENT_LOCALE") ?? process.env.DEFAULT_LOCALE;

  const response = await fetchCategoryDetails({ categoryUrl: url_key });
  const categoryDetail = response?.data?.categoryDetail;
  const breadcrumbs = response?.data?.breadcrumbs;

  const getBreadcrumbItems = (breadcrumbs: CategoryAPI.Breadcrumb[]) => {
    return [
      { label: lDic.general.home, href: `/${locale}` },
      ...(breadcrumbs.length > 0
        ? breadcrumbs.map(({ name, urlKey }) => ({
            label: name,
            href: `/${locale}/category/${urlKey}`,
          }))
        : [
            {
              label: categoryDetail?.name ?? url_key,
              href: `/${locale}/category/${url_key}`,
            },
          ]),
    ];
  };

  const [filterPanelResponse, productsResponse] = categoryDetail?.id
    ? await Promise.all([
        fetchProductFilterPanel({
          categoryId: categoryDetail?.id,
        }),
        fetchCategoryProducts({
          categoryId: categoryDetail?.id,
          pageNumber,
          searchText,
          sortableAttribute,
          sortOrder,
        }),
      ])
    : [
        {} as CategoryAPI.ListingFilterSectionResponse,
        {} as ProductAPI.ProductListResponse,
      ];

  const products = productsResponse?.data?.products ?? [];
  const pagination = productsResponse?.data?.pagination;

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
        breadcrumbItems={getBreadcrumbItems(breadcrumbs ?? [])}
        categoryDetail={categoryDetail ?? ({} as CategoryAPI.CategoryDetail)}
        localization={lDic}
        filterPanel={filterPanelResponse}
        searchParams={{
          view,
          searchText,
          pageNumber,
          sortableAttribute,
          sortOrder,
          filters,
        }}
        products={products}
        pagination={pagination ?? ({} as ProductAPI.Pagination)}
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

export default CategoryPage;
