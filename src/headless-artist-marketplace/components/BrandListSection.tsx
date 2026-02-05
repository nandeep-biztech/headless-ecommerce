"use client";

import { ProductAPI } from "headless-api-wrapper-types";
import { Alert } from "headless-ui-components/Utilities/Alert";
import {
  ProductListSortingOptions,
  ProductListViewSelection,
} from "headless-ui-components/ProductList";
import { useSearchParams } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";
import { useCallback, useContext, useMemo } from "react";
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
} from "@/components/ProductList/Skeleton/ProductListSectionSkeleton";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { useAppConfig } from "headless-ui-components/contexts";
import { useBrandDetail } from "./useBrandDetail";
import { CategoryType } from "headless-artist-marketplace/Brand";
import BrandListView from "./BrandListView";
import { FilterIcon } from "headless-ui-components/FilterPanel";

interface BrandListSectionProps {
  products: ProductAPI.Product[];
  pagination: {
    currentPage: number;
    total: number;
    limit: number;
    nextPage?: number;
  };
  sortingMethods: ArtistMarketplaceAPI.GetBrandFilterPanelResult["sortingMethods"];
  isProductsLoading: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  setSentinelRef: (el: HTMLDivElement | null) => void;
  changeUrl: (url: string) => void;
  findCategoryById: (
    categories: CategoryType[],
    targetId: string
  ) => CategoryType | undefined;
  validateLocale: (locale: string) => string;
  isFilterSidebarOpen: boolean;
  setIsFilterSidebarOpen: (isOpen: boolean) => void;
  appliedFiltersCount: number;
}

const BrandListSection = ({
  products,
  pagination,
  sortingMethods,
  isProductsLoading,
  isLoadingMore,
  hasMore,
  setSentinelRef,
  changeUrl,
  findCategoryById,
  validateLocale,
  isFilterSidebarOpen,
  setIsFilterSidebarOpen,
  appliedFiltersCount,
}: BrandListSectionProps) => {
  const {
    handleProductViewSelection,
    handleSortingChange,
    getSelectedSortingOption,
    defaultSort,
  } = useBrandDetail(changeUrl, findCategoryById, validateLocale);
  const { LinkComponent, ImageComponent } = useAppConfig();
  const { trackSelectItemEvent } = useGTMEvents();
  const { localization, storeURL } = useContext(LocalizationContext);
  const {
    cartAlert,
    clearCartAlert,
    wishlistAlert,
    clearWishlistAlert,
    checkProductInWishlist,
    getDefaultConfig,
  } = useProductCard("product-list");

  const router = useRouter();
  const searchParams = useSearchParams();

  const currentView = useMemo(
    () => searchParams.get("view") ?? "grid",
    [searchParams]
  );

  const handleViewChange = useCallback(
    (view: string) => handleProductViewSelection(searchParams, view),
    [searchParams]
  );

  const handleSortingChangeCallback = useCallback(
    (option: { name: string; key: string; value: string }) => {
      handleSortingChange(searchParams, option);
    },
    [searchParams]
  );

  const handleCardClick = useCallback(
    (product: ProductAPI.Product) => {
      trackSelectItemEvent(product, {
        productListTitle: "Brand Products",
        isSearchPage: false,
        searchText: "",
      });
      router.push(
        getProductDetailUrl(
          storeURL,
          product.customAttributes.urlKey,
          undefined
        )
      );
    },
    [router, storeURL, trackSelectItemEvent]
  );

  const header = useMemo(
    () => (
      <div className="flex flex-wrap items-center justify-between mb-7 sticky top-[59px] md:top-[90px] left-0 z-10 bg-white py-[10px] border-b border-[#ddd] lg:static lg:border-b-0 lg:top-auto">
        <div className="flex items-center md:w-fit gap-2.5">
          <FilterIcon
            label={localization.products.filter}
            isOpen={isFilterSidebarOpen}
            onClick={() => setIsFilterSidebarOpen(true)}
            ImageComponent={ImageComponent}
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
              options={[defaultSort, ...sortingMethods]}
              selectedOption={getSelectedSortingOption(
                sortingMethods,
                searchParams.get("sortableAttribute") ?? "",
                searchParams.get("sortOrder") ?? ""
              )}
              onChange={handleSortingChangeCallback}
            />
          )}
        </div>
      </div>
    ),
    [
      currentView,
      handleViewChange,
      handleSortingChangeCallback,
      localization,
      pagination.total,
      searchParams,
      sortingMethods,
      products.length,
      defaultSort,
    ]
  );

  const generateProductLink = (urlKey: string) => {
    return generateProductLinkHelper(urlKey, storeURL);
  };

  if (!isProductsLoading && products.length === 0) return null;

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
          LinkComponent={LinkComponent}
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
      <BrandListView
        categoryId={undefined}
        view={currentView}
        products={checkProductInWishlist(products)}
        productCardConfig={{
          ImageComponent,
          LinkComponent,
          ...getDefaultConfig({} as ProductAPI.Product),
          onCardClick: handleCardClick,
          cardTheme: "artistMarketplace",
          showArtistName: false,
        }}
        generateProductLink={generateProductLink}
        storeURL={storeURL}
      />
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

export default BrandListSection;
