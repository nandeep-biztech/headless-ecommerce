import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import { Alert } from "headless-ui-components/Utilities/Alert";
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
import {
  generateProductLink as generateProductLinkHelper,
  generateUUID,
} from "@/utils/helpers";
import { useProductCard } from "@/hooks/useProductCard";
import { getProductDetailUrl } from "@/utils/category";
import { useGTMEvents } from "@/hooks/useGTMEvents";
import {
  GridItemSkeleton,
  ListItemSkeleton,
} from "./Skeleton/ProductListSectionSkeleton";
import { useSetting } from "@/contexts/SettingContext";
import { FilterIcon } from "headless-ui-components/FilterPanel";

const ProductListSection = ({
  products,
  pagination,
  sortingMethods,
  categoryId,
  isProductsLoading,
  categoryName,
  isSearchPage,
  searchText,
  isLoadingMore,
  hasMore,
  setSentinelRef,
  isFilterSidebarOpen,
  setIsFilterSidebarOpen,
  appliedFiltersCount,
}: {
  products: ProductAPI.Product[];
  pagination: ProductAPI.Pagination;
  sortingMethods: CategoryAPI.SortingMethod[];
  categoryId?: number;
  isProductsLoading: boolean;
  categoryName?: string;
  isSearchPage?: boolean;
  searchText?: string;
  isLoadingMore: boolean;
  hasMore: boolean;
  setSentinelRef: (el: HTMLDivElement | null) => void;
  isFilterSidebarOpen: boolean;
  setIsFilterSidebarOpen: (isOpen: boolean) => void;
    appliedFiltersCount: number;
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
    () => searchParams.get("view") ?? "grid",
    [searchParams]
  );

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
      <div className="flex flex-wrap items-center justify-between mb-7 sticky top-[59px] md:top-[90px] left-0 z-10 bg-white py-[10px] border-b border-[#ddd] lg:static lg:border-b-0 lg:top-auto">
        <div className="flex items-center md:w-fit gap-2.5">
          <FilterIcon
            label={localization.products.filter}
            isOpen={isFilterSidebarOpen}
            onClick={() => setIsFilterSidebarOpen(true)}
            ImageComponent={Image}
            iconSrc="/images/icons/filter.svg"
            title={localization.products.filter}
            className="relative lg:hidden bg-white pr-2 border-r border-black "
            activeFiltersCount={appliedFiltersCount}
          />
          <ProductListViewSelection
            view={currentView}
            onViewChange={handleViewChange}
            localization={{
              gridView: localization.products.gridView,
              listView: localization.products.listView,
            }}
          />
          <p className="text-lightgray leading-6 border-l ps-3 ms-3 hidden lg:block">
            {localization.pagination.showing} {products.length}{" "}
            {localization.pagination.of} {pagination.total}{" "}
            {localization.pagination.results}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 md:flex-1 md:justify-end">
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
      products.length,
    ]
  );

  const generateProductLink = (urlKey: string) => {
    return generateProductLinkHelper(urlKey, storeURL);
  };

  const { artistMarketPlaceSettings } = useSetting();
  const isArtistMarketplaceEnabled =
    artistMarketPlaceSettings.isArtistMarketplaceEnable;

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
          isArtistMarketPlaceEnabled: isArtistMarketplaceEnabled,
          showArtistName: isArtistMarketplaceEnabled,
        }}
        generateProductLink={generateProductLink}
        storeURL={storeURL}
        ImageComponent={Image}
      />
      {/* Sentinel element for infinite scroll - placed at the end of ProductListView */}
      {hasMore && !isLoadingMore && (
        <div ref={setSentinelRef} className="h-1 w-full" aria-hidden="true" />
      )}
      {isLoadingMore && (
        <>
          {currentView === "list" ? (
            <>
              {Array.from({ length: 4 }, () => generateUUID()).map((id) => (
                <ListItemSkeleton key={id} />
              ))}
            </>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 my-8">
              {Array.from({ length: 4 }, () => generateUUID()).map((id) => (
                <GridItemSkeleton key={id} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ProductListSection;
