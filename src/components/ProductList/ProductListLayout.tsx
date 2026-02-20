"use client";

import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import { Breadcrumb } from "headless-ui-components/Utilities/Breadcrumb";
import Link from "next/link";
import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import ProductListFilterPanel from "./ProductListFilterPanel";
import ProductListSection from "./ProductListSection";
import { useSearchParams } from "next/navigation";
import ProductListBreadcrumbsSkeleton from "./Skeleton/ProductListBreadcrumbSkeleton";
import {
  BreadcrumbItem,
  Filters,
  SearchParams,
  View,
} from "@/types/productList.types";
import ProductListFilterPanelSkeleton from "./Skeleton/ProductListFilterPanelSkeleton";
import ProductListSectionSkeleton from "./Skeleton/ProductListSectionSkeleton";
import ProductListNotFound from "./ProductListNotFound";
import ProductListService from "@/services/ProductListService";
import { useLocalization } from "@/contexts/LocalizationContext";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import {
  BreadcrumbSchema,
  addUrlToLastBreadcrumb,
} from "headless-analytics-scripts";
import { useGTMEvents } from "@/hooks/useGTMEvents";
import {
  DEFAULT_ROWS_PER_PAGE_FOR_PRODUCT_GRID,
  DEFAULT_ROWS_PER_PAGE_FOR_PRODUCT_LIST,
  DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_PRODUCT_LIST,
  DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_PRODUCT_GRID,
  DEFAULT_IMAGE_PATH,
} from "@/constants";
import { generateProductLink as generateProductLinkHelper } from "@/utils/helpers";
import Cookies from "js-cookie";
import { NOT_LOGGED_IN_CUSTOMER_GROUP_ID } from "@/constants/customer";
import { useSetting } from "@/contexts/SettingContext";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useRecentlyOrderedItems } from "@/hooks/useRecentlyOrderedItems";
import { useRecentlyWishlistItems } from "@/hooks/useRecentlyWishlistItems";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { ROUTES } from "@/constants/route";
import RecentlyWishlistItemsSkeleton from "./RecentlyWishlistItemsSkeleton";
import RecentlyOrderItemsSkeleton from "./RecentlyOrderItemsSkeleton";
import {
  RecentlyOrderItems,
  RecentlyWishlistItems,
} from "headless-ui-components/ProductList";
import { useWishlistItems } from "@/contexts/WishlistContext";
import { useLazyLoadingList } from "@/hooks/useLazyLoadingList";

interface ProductListLayoutProps {
  breadcrumbItems: BreadcrumbItem[];
  categoryDetail?: CategoryAPI.CategoryDetail;
  isCategoryPage?: boolean;
  isCategoryDetailLoading?: boolean;
  isSearchPage?: boolean;
  initialProducts?: ProductAPI.Product[];
  initialPagination?: ProductAPI.Pagination;
  initialFilterPanel?: CategoryAPI.ListingFilterSectionResponse;
}

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const ProductListLayout = ({
  breadcrumbItems,
  categoryDetail,
  isCategoryPage = false,
  isCategoryDetailLoading = false,
  isSearchPage = false,
  initialProducts,
  initialPagination,
  initialFilterPanel,
}: ProductListLayoutProps) => {
  const { customerInfo } = useCustomerInfo();
  const { locale, localization, storeDetails, storeURL } = useLocalization();
  const { currencySettings } = useSetting();
  const { trackViewItemListEvent } = useGTMEvents();
  // URL and Search Parameters
  const searchParams = useSearchParams();
  const searchText = searchParams.get("searchText") ?? "";
  const previousSearchParamsRef = useRef<URLSearchParams | null>(null);
  const hasInitialServerData = !!initialProducts && !!initialPagination && !!initialFilterPanel;
  const hasFetchedInitialData = useRef<boolean>(hasInitialServerData);
  const lastTrackedSearchRef = useRef<string>("");
  const [isFetchingInitialData, setIsFetchingInitialData] =
    useState<boolean>(false);

  // Initialize product state with server data if available
  const getInitialProductState = () => {
    if (initialProducts && initialPagination) {
      const pageSize = initialPagination.limit || DEFAULT_ROWS_PER_PAGE_FOR_PRODUCT_GRID;
      const totalProducts = initialPagination.total || 0;
      const loadedProductsCount = initialProducts.length;
      const allProductsLoaded = totalProducts > 0 && loadedProductsCount >= totalProducts;
      const hasMoreProducts = !allProductsLoaded && totalProducts > 0 &&
        (initialPagination.nextPage !== undefined
          ? initialPagination.nextPage > initialPagination.currentPage
          : (initialPagination.currentPage || 1) * pageSize < totalProducts);

      return {
        products: initialProducts,
        pagination: initialPagination,
        isLoading: false,
        isLoadingMore: false,
        currentPage: initialPagination.currentPage || 1,
        hasMore: hasMoreProducts,
      };
    }
    return {
      products: [] as ProductAPI.Product[],
      pagination: {} as ProductAPI.Pagination,
      isLoading: true,
      isLoadingMore: false,
      currentPage: 1,
      hasMore: true,
    };
  };

  const productStateRef = useRef<{
    products: ProductAPI.Product[];
    pagination: ProductAPI.Pagination;
    isLoading: boolean;
    isLoadingMore: boolean;
    currentPage: number;
    hasMore: boolean;
  }>(getInitialProductState());

  const {
    recentlyOrderedItems,
    isLoading: isRecentlyOrderedItemsLoading,
    isAddToCartExecuting: isRecentlyOrderedItemsAddToCartExecuting,
    selectedItems,
    handleItemSelection,
    handleAddSelectedToCart,
    alert: recentlyOrderedAlert,
    clearAlert: recentlyOrderedClearAlert,
  } = useRecentlyOrderedItems();
  const {
    wishlistItems,
    isLoading: isWishlistItemsLoading,
    isAddingCartItem,
    isRemovingWishlistItem,
    handleAddWishlistItemToCart,
    handleRemoveWishlistItem,
    cartAlert: recentlyWishlistCartAlert,
    clearCartAlert: recentlyWishlistCartClearAlert,
  } = useRecentlyWishlistItems();
  const { wishlistCount } = useWishlistItems();
  // UI State
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);

  // Initialize filter state with server data if available
  const getInitialFilterState = () => {
    if (initialFilterPanel) {
      const keys = initialFilterPanel.data?.filterSection
        ?.filter((item) => item.code)
        .map((item) => item.code) ?? [];
      return {
        keys,
        isLoading: false,
        response: initialFilterPanel,
      };
    }
    return {
      keys: [] as string[],
      isLoading: true,
      response: {} as CategoryAPI.ListingFilterSectionResponse,
    };
  };

  // Data States
  const [filterState, setFilterState] = useState(getInitialFilterState());

  const [productState, setProductState] = useState(getInitialProductState());

  // Keep ref in sync with state
  useEffect(() => {
    productStateRef.current = productState;
  }, [productState]);

  // Derived/Computed Values
  const searchPageTitle = searchText
    ? `${localization.messages.search.searchResultsFor} "${searchText}"`
    : localization.messages.search.searchResults;

  const pageTitle = useMemo(() => {
    if (isCategoryPage) return categoryDetail?.name;
    if (isSearchPage) return searchPageTitle;
  }, [isCategoryPage, isSearchPage, categoryDetail?.name, searchPageTitle]);

  const currentView = useMemo(
    () => searchParams.get("view") ?? "grid",
    [searchParams]
  );

  const currentRowsPerPage = useMemo(() => {
    const defaultValue =
      currentView === "list"
        ? DEFAULT_ROWS_PER_PAGE_FOR_PRODUCT_LIST
        : DEFAULT_ROWS_PER_PAGE_FOR_PRODUCT_GRID;

    const allowedOptions =
      currentView === "list"
        ? DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_PRODUCT_LIST
        : DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_PRODUCT_GRID;

    const pageSize = Number(searchParams.get("pageSize")) || defaultValue;

    // Return defaultValue if pageSize is not in allowed options
    return allowedOptions.includes(pageSize) ? pageSize : defaultValue;
  }, [searchParams, currentView]);

  const parsedSearchParams: SearchParams = useMemo(
    () => ({
      searchText: searchParams.get("searchText") ?? "",
      pageNumber: Number(searchParams.get("pageNumber")) || 1,
      sortableAttribute: searchParams.get("sortableAttribute") ?? "",
      sortOrder: searchParams.get("sortOrder") ?? "",
      pageSize: Number(searchParams.get("pageSize")) || currentRowsPerPage,
      filters: {
        // Dynamically extract all filter keys from URL parameters
        ...Array.from(searchParams.entries())
          .filter(([key]) => key.startsWith("filters[") && key.endsWith("]"))
          .reduce((acc, [key]) => {
            const filterKey = key.slice(8, -1); // Remove 'filters[' and ']'
            if (!acc[filterKey]) {
              acc[filterKey] = searchParams.getAll(key);
            }
            return acc;
          }, {} as Filters),
      },
    }),
    [searchParams, filterState.keys, currentRowsPerPage]
  );

  // Track if filters/sorting changed to reset products
  const filtersAndSortingKey = useMemo(
    () =>
      JSON.stringify({
        filters: parsedSearchParams.filters,
        sortableAttribute: parsedSearchParams.sortableAttribute,
        sortOrder: parsedSearchParams.sortOrder,
        searchText: parsedSearchParams.searchText,
      }),
    [
      parsedSearchParams.filters,
      parsedSearchParams.sortableAttribute,
      parsedSearchParams.sortOrder,
      parsedSearchParams.searchText,
    ]
  );

  // Memoize expensive filter criteria generation
  const filterCriteria = useMemo(
    () => ({
      ...ProductListService.generateFilterCriteria(
        parsedSearchParams.filters ?? {}
      ),
    }),
    [parsedSearchParams.filters]
  );

  // Utility Functions
  const compareParamArrays = useCallback(
    (current: URLSearchParams, prev: URLSearchParams, key: string) => {
      const sortAndJoin = (params: URLSearchParams) =>
        params
          .getAll(key)
          .sort((a, b) => a.localeCompare(b))
          .join(",");
      return sortAndJoin(current) !== sortAndJoin(prev);
    },
    []
  );

  const fetchFilterPanelData = useCallback(async () => {
    try {
      setFilterState((prev) => ({ ...prev, isLoading: true }));

      const filterResponse: CategoryAPI.ListingFilterSectionResponse =
        await fetchClient.endpoint(API_ROUTES.GET_CATEGORY_FILTER_PANEL).get({
          ...(categoryDetail?.id && { categoryId: categoryDetail?.id }),
          ...(searchText && { searchText }),
          storeId: storeDetails?.storeId.toString() ?? "",
        });

      const updatedKeys =
        filterResponse.data?.filterSection
          ?.filter((item) => item.code)
          .map((item) => item.code) ?? [];

      setFilterState({
        response: filterResponse,
        keys: updatedKeys,
        isLoading: false,
      });
    } catch (error) {
      console.error("Failed to fetch filter panel:", error);
      setFilterState((prev) => ({ ...prev, isLoading: false }));
    }
  }, [categoryDetail?.id, searchText]);

  const fetchProductData = useCallback(
    async (pageNumber: number = 1, append: boolean = false) => {
      try {
        // Check if all products are already loaded before making API call
        if (append) {
          const currentState = productStateRef.current;
          const totalProducts = currentState.pagination.total || 0;
          const loadedProductsCount = currentState.products.length;

          // If all products are already loaded, don't fetch
          if (totalProducts > 0 && loadedProductsCount >= totalProducts) {
            setProductState((prev) => {
              const newState = {
                ...prev,
                hasMore: false,
                isLoadingMore: false,
              };
              productStateRef.current = newState;
              return newState;
            });
            return;
          }
        }

        if (append) {
          // When appending, preserve existing products and only set loading state
          setProductState((prev) => {
            const newState = {
              ...prev,
              isLoadingMore: true,
              // Explicitly preserve products
              products: prev.products,
            };
            productStateRef.current = newState;
            return newState;
          });
        } else {
          // When not appending (initial load or reset), set loading state
          // Products will be replaced when new data arrives
          setProductState((prev) => {
            const newState = {
              ...prev,
              // Keep existing products visible during loading (they'll be replaced when data arrives)
              products: prev.products,
              isLoading: true,
              isLoadingMore: false,
              currentPage: 1,
              hasMore: true,
            };
            productStateRef.current = newState;
            return newState;
          });
        }

        const productResponse: ProductAPI.ProductListResponse =
          await fetchClient.endpoint(API_ROUTES.GET_CATEGORY_PRODUCTS).get({
            urlKey: categoryDetail?.urlKey,
            storeId: storeDetails?.storeId.toString() ?? "",
            customerGroupId:
              customerInfo?.customerGroupId ??
              NOT_LOGGED_IN_CUSTOMER_GROUP_ID.toString(),
            currencyName:
              Cookies.get("CURRENT_CURRENCY") ?? currencySettings.default,
            categoryId: categoryDetail?.id,
            pageNumber,
            searchText: parsedSearchParams.searchText,
            sortableAttribute: parsedSearchParams.sortableAttribute,
            sortOrder: parsedSearchParams.sortOrder,
            pageSize: currentRowsPerPage,
            filterCriteria,
          });

        const newProducts = productResponse?.data?.products ?? [];
        const pagination =
          productResponse?.data?.pagination ?? ({} as ProductAPI.Pagination);

        // Check if there are more products using multiple methods
        const pageSize = pagination.limit || currentRowsPerPage;
        const totalProducts = pagination.total || 0;
        const loadedProductsCount = append
          ? productStateRef.current.products.length + newProducts.length
          : newProducts.length;

        // Check if all products are loaded by comparing loaded count with total
        const allProductsLoaded =
          totalProducts > 0 && loadedProductsCount >= totalProducts;

        const hasMoreProducts =
          !allProductsLoaded &&
          totalProducts > 0 &&
          (pagination.nextPage !== undefined
            ? pagination.nextPage > pagination.currentPage
            : pageNumber * pageSize < totalProducts);

        setProductState((prev) => {
          // When appending, merge with existing products; otherwise replace
          const updatedProducts = append
            ? [...prev.products, ...newProducts]
            : newProducts;

          const newState = {
            ...prev,
            products: updatedProducts,
            pagination,
            isLoading: false,
            isLoadingMore: false,
            currentPage: pageNumber,
            hasMore: hasMoreProducts,
          };
          productStateRef.current = newState;
          return newState;
        });
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setProductState((prev) => {
          const newState = {
            ...prev,
            // Preserve existing products even on error
            products: prev.products,
            isLoading: false,
            isLoadingMore: false,
          };
          productStateRef.current = newState;
          return newState;
        });
      }
    },
    [
      parsedSearchParams,
      filterCriteria,
      categoryDetail?.id,
      categoryDetail?.urlKey,
      storeDetails?.storeId,
      currencySettings.default,
      currentRowsPerPage,
    ]
  );

  // Reset products when filters/sorting/search changes
  useEffect(() => {
    if (
      (isCategoryPage && !categoryDetail?.id) ||
      (isSearchPage && !searchText)
    ) {
      return;
    }

    const previousParams = previousSearchParamsRef.current;
    const currentParams = searchParams;

    const getChangedKeys = () => {
      const currentKeys = Array.from(currentParams.entries()).map(
        ([key]) => key
      );
      const previousKeys = Array.from(previousParams?.entries() ?? []).map(
        ([key]) => key
      );

      return Array.from(new Set([...currentKeys, ...previousKeys])).filter(
        (key) =>
          previousParams &&
          compareParamArrays(currentParams, previousParams, key)
      );
    };

    const changedKeys = getChangedKeys();
    previousSearchParamsRef.current = searchParams;

    const shouldFetchProductData =
      !isFetchingInitialData &&
      !(
        (changedKeys.length === 1 && changedKeys.includes("view")) ||
        changedKeys.length === 0
      );

    // Skip initial fetch if we already have server data
    if (!hasFetchedInitialData.current && !isFetchingInitialData && !hasInitialServerData) {
      setIsFetchingInitialData(true);
      Promise.all([fetchFilterPanelData(), fetchProductData(1, false)])
        .then(() => {
          hasFetchedInitialData.current = true;
          setIsFetchingInitialData(false);
        })
        .catch((error) =>
          console.error("Failed to fetch initial data:", error)
        );
    } else if (shouldFetchProductData) {
      // When filters/sorting/search changes, preserve products until new ones are loaded
      // Just set loading state and reset pagination info
      setProductState((prev) => {
        const newState = {
          ...prev,
          // Keep existing products visible until new ones arrive
          products: prev.products,
          isLoading: true,
          isLoadingMore: false,
          currentPage: 1,
          hasMore: true,
        };
        productStateRef.current = newState;
        return newState;
      });
      // Fetch new data - products will be replaced when new data arrives
      fetchProductData(1, false);
    }
  }, [
    categoryDetail?.id,
    searchText,
    isCategoryPage,
    isSearchPage,
    filtersAndSortingKey,
    fetchProductData,
    fetchFilterPanelData,
    searchParams,
    compareParamArrays,
    isFetchingInitialData,
  ]);

  // Lazy loading hook for infinite scroll
  const handleLoadMore = useCallback(() => {
    const state = productStateRef.current;
    const totalProducts = state.pagination.total || 0;
    const loadedProductsCount = state.products.length;

    // Check if all products are already loaded
    const allProductsLoaded =
      totalProducts > 0 && loadedProductsCount >= totalProducts;

    if (
      !state.isLoadingMore &&
      !state.isLoading &&
      state.hasMore &&
      !allProductsLoaded &&
      !isFetchingInitialData &&
      state.products.length > 0
    ) {
      const nextPage = state.currentPage + 1;
      fetchProductData(nextPage, true);
    }
  }, [isFetchingInitialData, fetchProductData]);

  const { setSentinelRef } = useLazyLoadingList({
    onLoadMore: handleLoadMore,
    hasMore: productState.hasMore,
    isLoading: productState.isLoading,
    isLoadingMore: productState.isLoadingMore,
    isDisabled: isFilterSidebarOpen || isFetchingInitialData,
    rootMargin: "300px",
    threshold: 0.1,
  });

  useEffect(() => {
    const handleScrollPrevent = (event: Event) => {
      event.preventDefault();
    };

    if (isFilterSidebarOpen) {
      document.body.classList.add("overflow-hidden");
      window.addEventListener("scroll", handleScrollPrevent, {
        passive: false,
      });
    } else {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("scroll", handleScrollPrevent);
    }

    // Cleanup function to remove the class and event listener when the component unmounts
    return () => {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("scroll", handleScrollPrevent);
    };
  }, [isFilterSidebarOpen]);

  // Track view item list when products are loaded
  useEffect(() => {
    if (
      productState.products.length > 0 &&
      !productState.isLoading &&
      !isFetchingInitialData
    ) {
      // Create a unique key for this tracking session to prevent duplicates
      const trackingKey = `${isSearchPage ? "search" : "category"}_${searchText || categoryDetail?.name || "default"
        }_${productState.products.length}`;

      // Only track if we haven't already tracked this exact combination
      if (lastTrackedSearchRef.current !== trackingKey) {
        lastTrackedSearchRef.current = trackingKey;

        // Track view item list using the common hook
        trackViewItemListEvent(productState.products, {
          productListTitle: categoryDetail?.name,
          isSearchPage,
          searchText,
        });
      }
    }
  }, [
    productState.products,
    productState.isLoading,
    isFetchingInitialData,
    categoryDetail,
    isSearchPage,
    searchText,
  ]);

  const generateProductLink = (urlKey: string) => {
    return generateProductLinkHelper(urlKey, storeURL);
  };

  const appliedFilters = useMemo(
    () =>
      ProductListService.getAppliedFilters(
        currencySettings.available,
        locale,
        Cookies.get("CURRENT_CURRENCY") ?? currencySettings.default,
        parsedSearchParams.filters,
        filterState.response.data?.filterSection,
        filterState.response.data?.trendingCategories
      ),
    [
      parsedSearchParams.filters,
      filterState.response.data?.filterSection,
      filterState.response.data?.trendingCategories,
      currencySettings,
      locale,
    ]
  );

  if (
    (isCategoryPage &&
      !isCategoryDetailLoading &&
      Object.keys(categoryDetail ?? {}).length === 0) ||
    (!filterState.isLoading &&
      filterState.response.data?.filterSection.length === 0 &&
      filterState.response.data?.trendingCategories.length === 0)
  ) {
    return (
      <>
        <Breadcrumb
          LinkComponent={BreadcrumbLink}
          items={breadcrumbItems}
          breadcrumbWrapperClassName="border-t border-b bg-lightbg"
        />
        <section className="product-list pb-[40px] xl:pb-[54px] 2xl:pb-[70px] py-7 md:py-10">
          <div className="container container-small">
            <h1 className="text-[24px] lg:text-[32px] xl:text-[36px] 2xl:text-[40px] font-bold mb-4 xl:mb-8 text-left leading-[1.2]">
              {pageTitle}
            </h1>
            <ProductListNotFound />
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {!isSearchPage && (
        // Breadcrumb Schema
        <BreadcrumbSchema
          breadcrumbs={addUrlToLastBreadcrumb(
            breadcrumbItems,
            `${breadcrumbItems[breadcrumbItems.length - 2]?.href}/${categoryDetail?.urlKey
            }`
          )}
        />
      )}
      {isCategoryDetailLoading ? (
        <ProductListBreadcrumbsSkeleton className="border-t border-b bg-lightbg" />
      ) : (
        <Breadcrumb
          LinkComponent={BreadcrumbLink}
          items={breadcrumbItems}
          breadcrumbWrapperClassName="border-t border-b bg-lightbg"
        />
      )}
      <section className="product-list pb-[40px] xl:pb-[54px] 2xl:pb-[70px] py-7 md:py-10">
        <div className="container container-small">
          {recentlyOrderedAlert && (
            <Alert
              message={recentlyOrderedAlert.message}
              type={recentlyOrderedAlert.type}
              onClose={recentlyOrderedClearAlert}
            />
          )}
          {recentlyWishlistCartAlert && (
            <Alert
              message={recentlyWishlistCartAlert.message}
              type={recentlyWishlistCartAlert.type}
              onClose={recentlyWishlistCartClearAlert}
            />
          )}
          {isCategoryDetailLoading ? (
            <div className="text-[24px] lg:text-[32px] xl:text-[36px] 2xl:text-[40px] font-bold mb-4 xl:mb-8 text-left leading-[1.2]">
              <div className="bg-gray-300 skeleton h-10 md:h-14 rounded-md w-full md:w-96 mt-2"></div>
            </div>
          ) : (
            <h1 className="text-[24px] lg:text-[32px] xl:text-[36px] 2xl:text-[40px] font-bold mb-4 xl:mb-8 text-left leading-[1.2]">
              {pageTitle}
            </h1>
          )}
          <div className="flex flex-wrap">
            {filterState.isLoading ? (
              <ProductListFilterPanelSkeleton />
            ) : (
              <ProductListFilterPanel
                filterPanel={filterState.response}
                isFilterSidebarOpen={isFilterSidebarOpen}
                setIsFilterSidebarOpen={setIsFilterSidebarOpen}
                parsedSearchParams={parsedSearchParams}
                recentlyOrderedItems={recentlyOrderedItems}
                isRecentlyOrderedItemsLoading={isRecentlyOrderedItemsLoading}
                isRecentlyOrderedItemsAddToCartExecuting={
                  isRecentlyOrderedItemsAddToCartExecuting
                }
                selectedItems={selectedItems}
                onItemSelection={handleItemSelection}
                onAddSelectedToCart={handleAddSelectedToCart}
                wishlistItems={wishlistItems}
                isWishlistItemsLoading={isWishlistItemsLoading}
                addingCartItems={isAddingCartItem}
                onAddWishlistItemToCart={handleAddWishlistItemToCart}
                onRemoveWishlistItem={handleRemoveWishlistItem}
                isRemovingWishlistItem={isRemovingWishlistItem}
              />
            )}
            {isFetchingInitialData ||
              (productState.isLoading && filterState.isLoading) ? (
              <ProductListSectionSkeleton view={currentView as View} />
            ) : (
              <>
                <ProductListSection
                  products={productState.products}
                  pagination={productState.pagination}
                  appliedFiltersCount={appliedFilters.length ?? 0}
                  sortingMethods={
                    filterState.response?.data?.sortingMethods ?? []
                  }
                  categoryId={categoryDetail?.id}
                  isProductsLoading={productState.isLoading}
                  categoryName={categoryDetail?.name}
                  isSearchPage={isSearchPage}
                  searchText={searchText}
                  isLoadingMore={productState.isLoadingMore}
                  hasMore={productState.hasMore}
                  setSentinelRef={setSentinelRef}
                  isFilterSidebarOpen={isFilterSidebarOpen}
                  setIsFilterSidebarOpen={setIsFilterSidebarOpen}
                />
                {customerInfo && (
                  <>
                    <RecentlyOrderItems
                      className="block md:hidden mt-10 w-full"
                      recentlyOrderedItems={recentlyOrderedItems}
                      isLoading={isRecentlyOrderedItemsLoading}
                      isAddToCartExecuting={
                        isRecentlyOrderedItemsAddToCartExecuting
                      }
                      selectedItems={selectedItems}
                      onItemSelection={handleItemSelection}
                      onAddSelectedToCart={handleAddSelectedToCart}
                      localization={{
                        recentlyOrderedItems:
                          localization.products.recentlyOrderedItems,
                        cart: localization.products.cart,
                        viewAll: localization.general.viewAll,
                      }}
                      LinkComponent={Link}
                      RecentlyOrderItemsSkeleton={RecentlyOrderItemsSkeleton}
                      myOrdersLink={`${storeURL}${ROUTES.MYACCOUNT_ORDERS}`}
                    />
                    <RecentlyWishlistItems
                      className="block md:hidden pt-10 w-full"
                      wishlistItems={wishlistItems}
                      isLoading={isWishlistItemsLoading}
                      addingCartItems={isAddingCartItem}
                      onAddWishlistItemToCart={handleAddWishlistItemToCart}
                      onRemoveWishlistItem={handleRemoveWishlistItem}
                      isRemovingWishlistItem={isRemovingWishlistItem}
                      localization={{
                        recentlyWishlistItems:
                          localization.products.recentlyWishlistItems,
                        cart: localization.products.cart,
                        goToWishlist: localization.general.goToWishlist,
                        delete: localization.general.delete,
                        item: localization.cart.item,
                        items: localization.cart.items,
                      }}
                      LinkComponent={Link}
                      RecentlyWishlistItemsSkeleton={
                        RecentlyWishlistItemsSkeleton
                      }
                      myWishlistLink={`${storeURL}${ROUTES.MYACCOUNT_WISHLIST}`}
                      generateProductLink={generateProductLink}
                      wishlistCount={wishlistCount ?? 0}
                      defaultImage={DEFAULT_IMAGE_PATH}
                    />
                  </>
                )}
              </>
            )}

            {!productState.isLoading &&
              !isFetchingInitialData &&
              productState.products.length === 0 && <ProductListNotFound />}
          </div>
          {isFilterSidebarOpen && (
            <div
              className={`fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out ${isFilterSidebarOpen ? "opacity-60" : "opacity-0"
                }`}
            ></div>
          )}
        </div>
      </section>
    </>
  );
};

export default ProductListLayout;
