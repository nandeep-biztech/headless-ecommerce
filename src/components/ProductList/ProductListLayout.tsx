"use client";

import { Dictionary } from "@/app/dictionaries/types";
import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import { Breadcrumb, FilterIcon } from "headless-ui-components";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import ProductListFilterPanel from "./ProductListFilterPanel";
import ProductListSection from "./ProductListSection";
import { useSearchParams } from "next/navigation";
import ProductListBreadcrumbsSkeleton from "./Skeleton/ProductListBreadcrumbSkeleton";
import {
  fetchCategoryProducts,
  fetchProductFilterPanel,
} from "@/actions/products";
import { SearchParams, View } from "@/types/productList.types";
import ProductListFilterPanelSkeleton from "./Skeleton/ProductListFilterPanelSkeleton";
import ProductListSectionSkeleton from "./Skeleton/ProductListSectionSkeleton";
import ProductListNotFound from "./ProductListNotFound";
import ProductListService from "@/services/ProductListService";

interface ProductListLayoutProps {
  breadcrumbItems: { label: string; href: string }[];
  localization: Dictionary;
  categoryDetail?: CategoryAPI.CategoryDetail;
  isCategoryPage?: boolean;
  isCategoryDetailLoading?: boolean;
  isSearchPage?: boolean;
}

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const ProductListLayout = ({
  breadcrumbItems,
  categoryDetail,
  localization,
  isCategoryPage = false,
  isCategoryDetailLoading = false,
  isSearchPage = false,
}: ProductListLayoutProps) => {
  const searchParams = useSearchParams();
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] =
    useState<boolean>(false);
  const searchText = searchParams.get("searchText") ?? "";
  const searchPageTitle = searchText
    ? `${localization.messages.search.searchResultsFor} "${searchText}"`
    : localization.messages.search.searchResults;
  const parsedSearchParams: SearchParams = useMemo(
    () => ({
      searchText: searchParams.get("searchText") ?? "",
      pageNumber: parseInt(searchParams.get("pageNumber") ?? "1") ?? undefined,
      sortableAttribute: searchParams.get("sortableAttribute") ?? "",
      sortOrder: searchParams.get("sortOrder") ?? "",
      filters: ProductListService.parseFilterParams(
        Object.fromEntries(searchParams.entries())
      ),
    }),
    [searchParams]
  );

  const [isFilterPanelLoading, setIsFilterPanelLoading] = useState(true);
  const [filterPanelResponse, setFilterPanelResponse] =
    useState<CategoryAPI.ListingFilterSectionResponse>(
      {} as CategoryAPI.ListingFilterSectionResponse
    );

  useEffect(() => {
    if (
      (isCategoryPage && !categoryDetail?.id) ||
      (isSearchPage && !searchText)
    )
      return;

    const fetchFilterPanelData = async () => {
      try {
        setIsFilterPanelLoading(true);

        const filterResponse = await fetchProductFilterPanel({
          categoryId: categoryDetail?.id,
          searchText,
        });

        setFilterPanelResponse(filterResponse);
      } catch (error) {
        console.error("Failed to fetch filter panel:", error);
      } finally {
        setIsFilterPanelLoading(false);
      }
    };

    fetchFilterPanelData();
  }, [categoryDetail?.id, searchText, isCategoryPage, isSearchPage]);

  const { sortingMethods } = filterPanelResponse?.data ?? {};

  const [products, setProducts] = useState<ProductAPI.Product[]>([]);
  const [pagination, setPagination] = useState<ProductAPI.Pagination>(
    {} as ProductAPI.Pagination
  );
  const [isProductsLoading, setIsProductsLoading] = useState(true);

  useEffect(() => {
    if (
      (isCategoryPage && !categoryDetail?.id) ||
      (isSearchPage && !searchText)
    )
      return;

    const fetchProductData = async () => {
      try {
        setIsProductsLoading(true);

        const productResponse = await fetchCategoryProducts({
          categoryId: categoryDetail?.id,
          pageNumber: parsedSearchParams.pageNumber,
          searchText: parsedSearchParams.searchText,
          sortableAttribute: parsedSearchParams.sortableAttribute,
          sortOrder: parsedSearchParams.sortOrder,
          filterCriteria: {
            ...ProductListService.generateFilterCriteria(
              parsedSearchParams.filters ?? {}
            ),
            ...(categoryDetail?.id && {
              category_id: [
                ...(parsedSearchParams.filters?.category_id?.map((value) => ({
                  value,
                  conditionType: "eq",
                })) ?? []),
                {
                  value: categoryDetail?.id.toString(),
                  conditionType: "eq",
                },
              ],
            }),
          },
        });

        setProducts(productResponse?.data?.products ?? []);
        setPagination(
          productResponse?.data?.pagination ?? ({} as ProductAPI.Pagination)
        );
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setIsProductsLoading(false);
      }
    };

    fetchProductData();
  }, [
    parsedSearchParams.pageNumber,
    parsedSearchParams.searchText,
    parsedSearchParams.sortableAttribute,
    parsedSearchParams.sortOrder,
    parsedSearchParams.filters,
    categoryDetail?.id,
    isCategoryPage,
    isSearchPage,
    searchText,
  ]);

  const getPageTitle = () => {
    if (isCategoryPage) return categoryDetail?.name;
    if (isSearchPage) return searchPageTitle;
  };

  if (
    (isCategoryPage &&
      !isCategoryDetailLoading &&
      Object.keys(categoryDetail ?? {}).length === 0) ||
    (isSearchPage && !isProductsLoading && products.length === 0)
  ) {
    return (
      <>
        <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
        <section className="product-list pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
          <div className="container container-small">
            <ProductListNotFound localization={localization} />
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {isCategoryDetailLoading ? (
        <ProductListBreadcrumbsSkeleton />
      ) : (
        <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      )}
      <section className="product-list pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          {isCategoryDetailLoading ? (
            <div className="mb-6 xl:mb-10 max-[767px]:justify-center">
              <div className="bg-gray-300 animate-pulse h-10 md:h-14 rounded-md w-full md:w-96 mt-2"></div>
            </div>
          ) : (
            <div className="mb-6 xl:mb-10 flex gap-x-3 max-[767px]:border max-[767px]:border-slate-900 max-[767px]:rounded-full max-[767px]:p-3 max-[767px]:justify-center">
              <FilterIcon
                label={localization.general.filter}
                isOpen={isFilterSidebarOpen}
                onClick={() => setIsFilterSidebarOpen(true)}
                ImageComponent={Image}
                iconSrc="/images/icons/filter.svg"
              />
              <h1 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium">
                {getPageTitle()}
              </h1>
            </div>
          )}
          <div className="flex flex-wrap">
            {isFilterPanelLoading ? (
              <ProductListFilterPanelSkeleton />
            ) : (
              <ProductListFilterPanel
                filterPanel={filterPanelResponse}
                isFilterSidebarOpen={isFilterSidebarOpen}
                localization={localization}
                setIsFilterSidebarOpen={setIsFilterSidebarOpen}
              />
            )}
            {isProductsLoading ? (
              <ProductListSectionSkeleton
                view={searchParams.get("view") as View}
              />
            ) : (
              <>
                {products.length > 0 ? (
                  <ProductListSection
                    localization={localization}
                    products={products}
                    pagination={pagination}
                    sortingMethods={sortingMethods ?? []}
                  />
                ) : (
                  <ProductListNotFound localization={localization} />
                )}
              </>
            )}
          </div>
          {isFilterSidebarOpen && (
            <div
              className={`fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out ${
                isFilterSidebarOpen ? "opacity-60" : "opacity-0"
              }`}
            ></div>
          )}
        </div>
      </section>
    </>
  );
};

export default ProductListLayout;
