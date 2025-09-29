import {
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
import { useSearchParams } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";
import { useCallback, useContext, useEffect, useMemo } from "react";
import ProductListService from "@/services/ProductListService";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { usePagination } from "@/hooks/usePagination";
import {
  isDesktop,
  isMobile,
  generateProductLink as generateProductLinkHelper,
} from "@/utils/helpers";
import { useProductCard } from "@/hooks/useProductCard";
import { getProductDetailUrl } from "@/utils/category";
import { useGTMEvents } from "@/hooks/useGTMEvents";

const ProductListSection = ({
  products,
  pagination,
  sortingMethods,
  categoryId,
  isProductsLoading,
  categoryName,
  isSearchPage,
  searchText,
}: {
  products: ProductAPI.Product[];
  pagination: ProductAPI.Pagination;
  sortingMethods: CategoryAPI.SortingMethod[];
  categoryId?: number;
  isProductsLoading: boolean;
  categoryName?: string;
  isSearchPage?: boolean;
  searchText?: string;
}) => {
  const { trackSelectItemEvent } = useGTMEvents();
  const { localization, storeURL } = useContext(LocalizationContext);
  const {
    cartAlert,
    clearCartAlert,
    setCategoryId,
    wishlistAlert,
    clearWishlistAlert,
    checkProductInWishlist,
    getDefaultConfig,
  } = useProductCard("product-list");

  useEffect(() => {
    setCategoryId(categoryId ?? null);
  }, [categoryId, setCategoryId]);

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

  const handleChangeRowsPerPage = useCallback(
    (limit: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("pageSize", limit.toString());
      params.set("pageNumber", "1");
      router.push(`?${decodeURI(params.toString())}`);
    },
    [router, searchParams]
  );

  const handleCardClick = useCallback(
    (product: ProductAPI.Product) => {
      trackSelectItemEvent(product, {
        productListTitle: categoryName ?? "",
        isSearchPage: isSearchPage ?? false,
        searchText: searchText ?? "",
      });
      router.push(
        getProductDetailUrl(
          storeURL,
          product.customAttributes.urlKey,
          categoryId ?? undefined
        )
      );
    },
    [
      router,
      storeURL,
      categoryId,
      categoryName,
      isSearchPage,
      searchText,
      trackSelectItemEvent,
    ]
  );

  // Memoized header component
  const header = useMemo(
    () => (
      <div className="flex flex-wrap items-center justify-between mb-7">
        <div className="flex items-center w-full md:w-fit">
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
        <div className="flex flex-wrap items-center gap-2 md:flex-1 md:justify-end">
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

  const generateProductLink = (urlKey: string) => {
    return generateProductLinkHelper(urlKey, storeURL);
  };

  if (!isProductsLoading && products.length === 0) return;

  return (
    <div
      className={`flex-1 ${
        isProductsLoading ? "pointer-events-none opacity-20" : ""
      }`}
    >
      {wishlistAlert && (
        <Alert
          message={wishlistAlert.message}
          type={wishlistAlert.type}
          onClose={clearWishlistAlert}
          LinkComponent={Link}
          link={wishlistAlert.link}
          linkText={wishlistAlert.linkText}
          afterLinkMessage={wishlistAlert.afterLinkMessage}
        />
      )}
      {cartAlert && (
        <Alert
          message={cartAlert.message}
          type={cartAlert.type}
          onClose={clearCartAlert}
        />
      )}
      {header}
      <ProductListView
        categoryId={categoryId}
        view={currentView}
        products={checkProductInWishlist(products)}
        productCardConfig={{
          ImageComponent: Image,
          LinkComponent: Link,
          ...getDefaultConfig({} as ProductAPI.Product),
          onCardClick: handleCardClick,
        }}
        generateProductLink={generateProductLink}
        isMobile={!isDesktop()}
        localization={{
          socialMediaShare: localization.socialMediaShare,
        }}
        storeURL={storeURL}
        ImageComponent={Image}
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
