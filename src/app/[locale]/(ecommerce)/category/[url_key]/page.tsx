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
import { SearchParams } from "@/types/productList.types";
import ProductListService from "@/services/ProductListService";

type CategoryPageProps = {
  params: { url_key: string };
  searchParams: SearchParams;
};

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
  searchParams,
}: CategoryPageProps) => {
  const lDic = await getLocaleDictionary();
  const locale = getCookie("CURRENT_LOCALE") ?? process.env.DEFAULT_LOCALE;

  const response = await fetchCategoryDetails({ categoryUrl: url_key });
  const categoryDetail =
    response?.data?.categoryDetail ?? ({} as CategoryAPI.CategoryDetail);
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

  const filters = ProductListService.parseFilterParams(searchParams);
  const filterCriteria = ProductListService.generateFilterCriteria(
    filters,
    categoryDetail
  );
  const [filterPanelResponse, productsResponse] =
    await ProductListService.fetchFilteredData(
      searchParams,
      filterCriteria,
      categoryDetail
    );
  const products = productsResponse?.data?.products ?? [];
  const pagination =
    productsResponse?.data?.pagination ?? ({} as ProductAPI.Pagination);

  return (
    <React.Suspense
      fallback={
        <>
          <ProductListSkeleton view={searchParams.view} />
          <FrequentlyAskedQuestionsSkeleton />
          <BlogSkeleton containerClass="container-small" />
        </>
      }
    >
      <ProductListLayout
        breadcrumbItems={getBreadcrumbItems(breadcrumbs ?? [])}
        categoryDetail={categoryDetail}
        localization={lDic}
        filterPanel={filterPanelResponse}
        searchParams={{ ...searchParams, filters }}
        products={products}
        pagination={pagination}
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
