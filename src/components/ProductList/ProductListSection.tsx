import { Dictionary } from "@/app/dictionaries/types";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import {
  Pagination,
  ProductListSortingOptions,
  ProductListView,
  ProductListViewSelection,
} from "headless-ui-components";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { usePagination } from "../../hooks/usePagination";

const ProductListSection = ({
  products,
  localization,
  searchParams,
  pagination,
  sortingMethods,
}: {
  products: ProductAPI.Product[];
  localization: Dictionary;
  searchParams: {
    view?: string;
    pageNumber?: number;
    sortableAttribute?: string;
    sortOrder?: string;
    searchText?: string;
    filters?: Record<string, (string | number[])[]>;
  };
  pagination: ProductAPI.Pagination;
  sortingMethods: CategoryAPI.SortingMethod[];
}) => {
  const router = useRouter();
  const [isGridView, setIsGridView] = useState(searchParams.view === "grid");
  const searchUrlParams = useSearchParams();
  const pathname = usePathname();
  const isSearchPage = pathname.includes("search");

  const handleProductViewSelection = (isGridView: boolean) => {
    const params = new URLSearchParams(searchUrlParams.toString());
    params.set("view", isGridView ? "grid" : "list");
    router.push(`?${params.toString()}`);
    setIsGridView(isGridView);
  };

  const defaultSort = { key: "", name: "Default Sorting", value: "" };
  const getSelectedSortingOption = () => {
    if (!searchParams.sortableAttribute || !searchParams.sortOrder)
      return defaultSort;
    return (
      sortingMethods.find(
        (method) =>
          method.key.toLowerCase() ===
            searchParams?.sortableAttribute?.toLowerCase() &&
          method.value.toLowerCase() === searchParams?.sortOrder?.toLowerCase()
      ) || defaultSort
    );
  };

  const handleSortingChange = (option: CategoryAPI.SortingMethod) => {
    const params = new URLSearchParams(searchUrlParams.toString());

    if (option.key !== "" && option.value !== "") {
      params.set("sortableAttribute", option.key);
      params.set("sortOrder", option.value);
    }

    if (isSearchPage && searchParams.searchText) {
      params.set("searchText", searchParams.searchText);
    }

    params.set("pageNumber", "1");
    router.push(`?${params.toString()}`);
  };

  const currentPage = Number(searchParams.pageNumber) || 1;
  const { startItem, endItem, totalPages } = usePagination({
    currentPage,
    itemsPerPage: pagination.limit,
    total: pagination.total,
  });

  const handlePageChange = useCallback(
    (page: number) => {
      const params = new URLSearchParams(searchUrlParams.toString());
      params.set("pageNumber", page.toString());
      router.push(`?${params.toString()}`);
    },
    [router, searchUrlParams]
  );

  return (
    <div className="flex-1">
      <div className="flex flex-wrap items-center justify-between mb-7">
        <div className="flex items-center md:w-1/2">
          <ProductListViewSelection
            isGridView={isGridView}
            onViewChange={handleProductViewSelection}
            localization={{
              gridView: localization.products.gridView,
              listView: localization.products.listView,
            }}
          />
          <p className="text-lightgray leading-6 border-l ps-3 ms-3 hidden lg:block">
            {localization.pagination.showing} {startItem}–{endItem}{" "}
            {localization.pagination.of} {pagination.total}{" "}
            {localization.pagination.results}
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
          shopNow: localization.products.shopNow,
          addToWishlist: localization.products.addToWishlist,
          isNew: localization.products.isNew,
          isOnSale: localization.products.isOnSale,
        }}
        ratingConfig={{
          emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
          fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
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
            prevLabel: localization.pagination.prevLabel,
            nextLabel: localization.pagination.nextLabel,
          }}
        />
      )}
    </div>
  );
};

export default ProductListSection;
