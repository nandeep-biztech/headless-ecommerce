"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import { Breadcrumb, Pagination } from "headless-ui-components";
import ProductListContent from "./ProductListContent";
import ProductListingViewSelection from "./ProductListingViewSelection";
import ProductListingSortingOptions from "./ProductListingSortingOptions";
import { useRouter, useSearchParams } from "next/navigation";
import ProductListAppliedFilter from "./ProductListAppliedFilter";
import ProductListTrendingCategories from "./ProductListTrendingCategories";
import ProductListingFilterAttributeList from "./ProductListingFilterAttributeList";

interface ProductListingLayoutProps {
  title: string;
  trendingCategories: CategoryAPI.TrendingCategory[];
  filterSection: CategoryAPI.FilterSection[];
  sortingMethods: CategoryAPI.SortingMethod[];
  selectedCategory: CategoryAPI.CategoryDetail | null;
  breadcrumbItems: { label: string; href: string }[];
  products: ProductAPI.Product[];
  pagination: ProductAPI.Pagination;
  appliedFilters: { type: string; value: string }[];
  localization: {
    shopNow: string;
    addToWishlist: string;
    prevLabel: string;
    nextLabel: string;
    showing: string;
    of: string;
    results: string;
    gridView: string;
    listView: string;
    filter: string;
    searchNoResults: string;
    searchTextTooShort: string;
  };
  isSearchPage?: boolean;
}

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const ProductListingLayout = ({
  title,
  trendingCategories,
  sortingMethods,
  selectedCategory,
  breadcrumbItems,
  filterSection,
  products,
  pagination,
  appliedFilters,
  localization = {
    shopNow: "Shop Now",
    addToWishlist: "Add to Wishlist",
    prevLabel: "Previous",
    nextLabel: "Next",
    showing: "Showing",
    of: "of",
    results: "results",
    gridView: "Grid View",
    listView: "List View",
    filter: "Filter",
    searchNoResults: "No results found",
    searchTextTooShort:
      "Please enter at least three characters to search for products.",
  },
  isSearchPage = false,
}: ProductListingLayoutProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isGridView, setIsGridView] = useState(true);

  const currentPage = Number(searchParams.get("pageNumber")) || 1;
  const itemsPerPage = pagination.limit;
  const totalPages = Math.ceil(pagination.total / itemsPerPage);

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("pageNumber", page.toString());

    router.push(`?${params.toString()}`);
  };

  // Calculate the range of items being shown
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, pagination.total);

  return (
    <>
      <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      <section className="product-list pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <div className="mb-6 xl:mb-10 flex gap-x-3 max-[767px]:border max-[767px]:border-slate-900 max-[767px]:rounded-full max-[767px]:p-3 max-[767px]:justify-center">
            <button className="md:hidden" onClick={() => setIsFilterOpen(true)}>
              <Image
                src="/images/icons/filter.svg"
                title={localization.filter}
                alt={localization.filter}
                width="18"
                height="12"
              />
            </button>
            <h1 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium">
              {title}
            </h1>
          </div>
          {products.length > 0 && (
            <div className="flex flex-wrap">
              <div
                className={`w-[300px] xl:w-[380px] 2xl:w-[415px] *:border-b *:mb-7 xl:*:mr-10 2xl:*:mr-20 *:pb-5 md:mr-8 max-[767px]:*:px-5 max-[767px]:overflow-x-auto max-[767px]:fixed max-[767px]:transform max-[767px]:top-0 max-[767px]:left-0 max-[767px]:bottom-0 max-[767px]:bg-white max-[767px]:z-[999] max-[767px]:transition-all max-[767px]:duration-300 max-[767px]:ease-in ${
                  isFilterOpen
                    ? "max-[767px]:translate-x-0"
                    : "max-[767px]:-translate-x-full"
                }`}
              >
                <div className="flex justify-between items-center md:hidden !py-3">
                  <p className="text-lg font-semibold">{localization.filter}</p>
                  <button onClick={() => setIsFilterOpen(false)}>
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>
                <div>
                  <h3 className="hidden md:block md:text-lg lg:text-2xl font-medium mb-3">
                    Now Shopping by
                  </h3>
                  <ProductListAppliedFilter filters={appliedFilters} />
                </div>

                <div>
                  <h3 className="md:text-xl font-medium mb-4">
                    Trending Categories
                  </h3>
                  <ProductListTrendingCategories
                    categories={trendingCategories}
                    selectedCategory={selectedCategory}
                  />
                </div>
                <ProductListingFilterAttributeList
                  filterSections={filterSection}
                />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between mb-7">
                  <div className="flex items-center md:w-1/2">
                    <ProductListingViewSelection
                      isGridView={isGridView}
                      onViewChange={setIsGridView}
                      localization={{
                        gridView: localization.gridView,
                        listView: localization.listView,
                      }}
                    />
                    <p className="text-lightgray leading-6 border-l ps-3 ms-3 hidden lg:block">
                      {localization.showing} {startItem}–{endItem}{" "}
                      {localization.of} {pagination.total}{" "}
                      {localization.results}
                    </p>
                  </div>
                  {sortingMethods.length > 0 && (
                    <ProductListingSortingOptions options={sortingMethods} />
                  )}
                </div>
                <ProductListContent
                  isGridView={isGridView}
                  products={products}
                  localization={{
                    shopNow: localization.shopNow,
                    addToWishlist: localization.addToWishlist,
                  }}
                />
                {totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                    localization={{
                      prevLabel: localization.prevLabel,
                      nextLabel: localization.nextLabel,
                    }}
                  />
                )}
              </div>
            </div>
          )}
          {!products.length && isSearchPage && (
            <p className="text-lg">{localization.searchNoResults}</p>
          )}
          {searchParams.get("searchText") &&
            isSearchPage &&
            (searchParams.get("searchText")?.length ?? 0) < 3 &&
            !products.length && (
              <p className="text-lg">{localization.searchTextTooShort}</p>
            )}
        </div>
      </section>
    </>
  );
};

export default ProductListingLayout;
