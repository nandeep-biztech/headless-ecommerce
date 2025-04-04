import {
  DEFAULT_IMAGE_PATH,
  DEFAULT_ROWS_PER_PAGE_FOR_PRODUCT_GRID,
  DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_PRODUCT_GRID,
  DEFAULT_ROWS_PER_PAGE_FOR_PRODUCT_LIST,
  DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_PRODUCT_LIST,
} from "@/constants";
import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { Pagination, PerPageOptions } from "headless-ui-components/Utilities";
import {
  ProductListSortingOptions,
  ProductListView,
  ProductListViewSelection,
} from "headless-ui-components/ProductList";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useContext, useMemo } from "react";
import ProductListService from "@/services/ProductListService";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { getProductDetailUrl } from "@/utils/category";
import { usePagination } from "@/hooks/usePagination";
import { useWishlist } from "@/hooks/useWishlist";
import { useWishlistContext } from "@/contexts/WishlistContext";
import { isMobile } from "@/utils/helpers";

const ProductListSection = ({
  products,
  pagination,
  sortingMethods,
  categoryId,
}: {
  products: ProductAPI.Product[];
  pagination: ProductAPI.Pagination;
  sortingMethods: CategoryAPI.SortingMethod[];
  categoryId?: number;
}) => {
  const { localization, storeURL } = useContext(LocalizationContext);
  const { addItemToWishlist, alert, clearAlert, removeItemFromWishlist } =
    useWishlist();
  const { wishlistItems } = useWishlistContext();

  // Map products and check if they exist in wishlist
  const productsWithWishlist = products.map((product) => ({
    ...product,
    isWishlist: wishlistItems?.includes(product.sku) || false,
  }));

  const router = useRouter();
  const searchParams = useSearchParams();

  // Group related state/calculations
  const currentView = useMemo(
    () => (isMobile() ? "list" : searchParams.get("view") ?? "grid"),
    [searchParams]
  );
  const currentPage = useMemo(
    () => Number(searchParams.get("pageNumber")) || 1,
    [searchParams]
  );

  const { startItem, endItem, totalPages, currentRowsPerPage } = usePagination({
    currentPage,
    total: pagination.total,
    options:
      currentView === "list"
        ? DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_PRODUCT_LIST
        : DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_PRODUCT_GRID,
    defaultValue:
      currentView === "list"
        ? DEFAULT_ROWS_PER_PAGE_FOR_PRODUCT_LIST
        : DEFAULT_ROWS_PER_PAGE_FOR_PRODUCT_GRID,
  });

  // Memoized event handlers
  const handleViewChange = useCallback(
    (view: string) =>
      ProductListService.handleProductViewSelection(searchParams, view),
    [searchParams]
  );

  const handleSortingChange = useCallback(
    (option: CategoryAPI.SortingMethod) =>
      ProductListService.handleSortingChange(searchParams, option),
    [searchParams]
  );

  const handlePageChange = useCallback(
    (page: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("pageNumber", page.toString());
      router.push(`?${decodeURI(params.toString())}`);
    },
    [router, searchParams]
  );
  const handleCardClick = useCallback(
    (product: ProductAPI.Product) => {
      router.push(
        getProductDetailUrl(
          storeURL,
          product.customAttributes.urlKey,
          categoryId
        )
      );
    },
    [router, storeURL, categoryId]
  );

  const handleShopNowClick = useCallback(
    (product: ProductAPI.Product) => {
      handleCardClick(product);
    },
    [handleCardClick]
  );

  const handleWishlistClick = useCallback(
    async (product: ProductAPI.Product): Promise<boolean> => {
      const action = product.isWishlist
        ? removeItemFromWishlist({ sku: product.sku })
        : addItemToWishlist({ sku: product.sku, qty: 1 });

      return await action.then((response) => {
        if (response) product.isWishlist = !product.isWishlist;
        return response;
      });
    },
    [addItemToWishlist, removeItemFromWishlist]
  );

  const handleChangeRowsPerPage = useCallback(
    (limit: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("pageSize", limit.toString());
      params.set("pageNumber", "1");
      router.push(`?${decodeURI(params.toString())}`);
    },
    [router, searchParams]
  );
  // Memoized header component
  const header = useMemo(
    () => (
      <div className="flex flex-wrap items-center justify-between mb-7">
        <div className="flex items-center md:w-1/2">
          {!isMobile() && (
            <ProductListViewSelection
              view={currentView}
              onViewChange={handleViewChange}
              localization={{
                gridView: localization.products.gridView,
                listView: localization.products.listView,
              }}
            />
          )}
          <p className="text-lightgray leading-6 border-l ps-3 ms-3 hidden lg:block">
            {localization.pagination.showing} {startItem}–{endItem}{" "}
            {localization.pagination.of} {pagination.total}{" "}
            {localization.pagination.results}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <PerPageOptions
            options={
              currentView === "list"
                ? DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_PRODUCT_LIST
                : DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_PRODUCT_GRID
            }
            selectedOption={currentRowsPerPage}
            onChange={handleChangeRowsPerPage}
            label={localization.pagination.resultsPerPage}
          />
          {sortingMethods.length > 0 && (
            <ProductListSortingOptions
              options={[ProductListService.defaultSort, ...sortingMethods]}
              selectedOption={ProductListService.getSelectedSortingOption(
                sortingMethods,
                searchParams.get("sortableAttribute") ?? "",
                searchParams.get("sortOrder") ?? ""
              )}
              onChange={handleSortingChange}
            />
          )}
        </div>
      </div>
    ),
    [
      currentView,
      handleViewChange,
      handleSortingChange,
      localization,
      pagination.total,
      searchParams,
      sortingMethods,
      startItem,
      endItem,
      handleChangeRowsPerPage,
      currentRowsPerPage,
    ]
  );

  return (
    <div className="flex-1">
      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={clearAlert}
          LinkComponent={Link}
          link={alert.link}
          linkText={alert.linkText}
          afterLinkMessage={alert.afterLinkMessage}
        />
      )}
      {header}
      <ProductListView
        categoryId={categoryId}
        view={currentView}
        products={productsWithWishlist}
        productCardConfig={{
          defaultImagePath: DEFAULT_IMAGE_PATH,
          ImageComponent: Image,
          LinkComponent: Link,
          imageWidth: 200,
          imageHeight: 200,
          localization: {
            isNew: localization.products.isNew,
            isOnSale: localization.products.isOnSale,
            addToWishlist: localization.products.addToWishlist,
            removeFromWishlist: localization.products.removeFromWishlist,
          },
          ratingConfig: {
            emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
            fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
            fractions: 0.1,
            readonly: true,
          },
          productDetailURL: getProductDetailUrl(storeURL),
          shopNowButtonConfig: {
            title: localization.products.shopNow,
          },
          product: {} as ProductAPI.Product,
          onCardClick: handleCardClick,
          onShopNowClick: handleShopNowClick,
          onWishlistClick: handleWishlistClick,
        }}
      />
      {totalPages > 1 && (
        <div className="pt-[40px] xl:pt-[54px] 2xl:pt-[70px]">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            localization={{
              prevLabel: localization.pagination.prevLabel,
              nextLabel: localization.pagination.nextLabel,
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ProductListSection;
