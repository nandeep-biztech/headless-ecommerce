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
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { usePagination } from "../../hooks/usePagination";
import { SearchParams } from "@/types/productList.types";
import ProductListService from "@/services/ProductListService";

const ProductListSection = ({
  products,
  localization,
  searchParams,
  pagination,
  sortingMethods,
}: {
  products: ProductAPI.Product[];
  localization: Dictionary;
  searchParams: SearchParams;
  pagination: ProductAPI.Pagination;
  sortingMethods: CategoryAPI.SortingMethod[];
}) => {
  const router = useRouter();
  const searchUrlParams = useSearchParams();
  const currentView = searchUrlParams.get("view") ?? "grid";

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
      router.push(`?${decodeURI(params.toString())}`);
    },
    [router, searchUrlParams]
  );

  return (
    <div className="flex-1">
      <div className="flex flex-wrap items-center justify-between mb-7">
        <div className="flex items-center md:w-1/2">
          <ProductListViewSelection
            view={currentView}
            onViewChange={(view) =>
              ProductListService.handleProductViewSelection(
                searchUrlParams,
                view
              )
            }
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
            options={[ProductListService.defaultSort, ...sortingMethods]}
            selectedOption={ProductListService.getSelectedSortingOption(
              sortingMethods,
              searchParams.sortableAttribute,
              searchParams.sortOrder
            )}
            onChange={(option) =>
              ProductListService.handleSortingChange(
                searchUrlParams,
                option,
                router
              )
            }
          />
        )}
      </div>
      <ProductListView
        defaultImagePath={DEFAULT_IMAGE_PATH}
        ImageComponent={Image}
        LinkComponent={Link}
        view={currentView}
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
