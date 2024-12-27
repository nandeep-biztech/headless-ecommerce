"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import {
  Pagination,
  Breadcrumb,
  FilterIcon,
  AppliedFilterSection,
  NestedCategoryList,
  ProductListViewSelection,
  ProductListSortingOptions,
  ProductListView,
} from "headless-ui-components";
import { useRouter, useSearchParams } from "next/navigation";
import {
  DEFAULT_IMAGE_PATH,
  PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN,
} from "@/constants";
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
    nowShoppingBy: string;
    trendingCategories: string;
    isNew: string;
    isOnSale: string;
  };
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
    nowShoppingBy: "Now Shopping By",
    trendingCategories: "Trending Categories",
    isNew: "New",
    isOnSale: "Sale",
  },
}: ProductListingLayoutProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const sortableAttribute = searchParams.get("sortableAttribute") ?? "";
  const sortOrder = searchParams.get("sortOrder") ?? "";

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

  const defaultSort = { key: "", name: "Default Sorting", value: "" };
  const getSelectedSortingOption = () => {
    if (!sortableAttribute || !sortOrder) return defaultSort;
    return (
      sortingMethods.find(
        (method) =>
          method.key.toLowerCase() === sortableAttribute.toLowerCase() &&
          method.value.toLowerCase() === sortOrder.toLowerCase()
      ) || defaultSort
    );
  };

  const handleSortingChange = (option: CategoryAPI.SortingMethod) => {
    const params = new URLSearchParams();

    if (option.key !== "" && option.value !== "") {
      params.set("sortableAttribute", option.key);
      params.set("sortOrder", option.value);
    }

    params.set("pageNumber", "1");
    router.push(`?${params.toString()}`);
  };

  return (
    <>
      <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      <section className="product-list pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <div className="mb-6 xl:mb-10 flex gap-x-3 max-[767px]:border max-[767px]:border-slate-900 max-[767px]:rounded-full max-[767px]:p-3 max-[767px]:justify-center">
            <FilterIcon
              label={localization.filter}
              isOpen={isFilterOpen}
              onClick={() => setIsFilterOpen(true)}
              ImageComponent={Image}
              iconSrc="/images/icons/filter.svg"
            />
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

                {appliedFilters.length > 0 && (
                  <div>
                    <h3 className="hidden md:block md:text-lg lg:text-2xl font-medium mb-3">
                      {localization.nowShoppingBy}
                    </h3>
                    <AppliedFilterSection
                      items={appliedFilters}
                      onRemove={() => {}}
                    />
                  </div>
                )}

                {trendingCategories.length > 0 && (
                  <div>
                    <h3 className="md:text-xl font-medium mb-4">
                      {localization.trendingCategories}
                    </h3>
                    <NestedCategoryList
                      categories={trendingCategories}
                      selectedId={selectedCategory?.id}
                      initialShownCount={PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN}
                    />
                  </div>
                )}

                {filterSection.length > 0 && (
                  <ProductListingFilterAttributeList
                    filterSection={filterSection}
                  />
                )}
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between mb-7">
                  <div className="flex items-center md:w-1/2">
                    <ProductListViewSelection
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
                    <ProductListSortingOptions
                      options={[defaultSort, ...sortingMethods]}
                      selectedOption={getSelectedSortingOption()}
                      onChange={handleSortingChange}
                    />
                  )}
                </div>
                <ProductListView
                  defaultImagePath={DEFAULT_IMAGE_PATH}
                  ImageComponent={Image}
                  LinkComponent={Link}
                  isGridView={isGridView}
                  products={products}
                  localization={{
                    shopNow: localization.shopNow,
                    addToWishlist: localization.addToWishlist,
                    isNew: localization.isNew,
                    isOnSale: localization.isOnSale,
                  }}
                  ratingConfig={{
                    emptySymbol:
                      "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
                    fullSymbol:
                      "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
                    fractions: 0.1,
                    readonly: true,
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
          {!products.length && (
            <p className="text-lg">{localization.searchNoResults}</p>
          )}
        </div>
      </section>
    </>
  );
};

export default ProductListingLayout;
