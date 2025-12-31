"use client";

import { ProductAPI, CategoryAPI, WidgetAPI } from "headless-api-wrapper-types";
import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import BrandListFilterPanel from "./BrandFilterPanel";
import BrandListSection from "./BrandListSection";
import {
  CategoryType,
  Filters,
  SearchParams,
} from "headless-artist-marketplace/Brand";
import { useLocalization } from "@/contexts/LocalizationContext";
import {
  DEFAULT_ROWS_PER_PAGE_FOR_PRODUCT_GRID,
  DEFAULT_ROWS_PER_PAGE_FOR_PRODUCT_LIST,
  DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_PRODUCT_LIST,
  DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_PRODUCT_GRID,
} from "@/constants";
import { isDesktop, isMobile } from "@/utils/helpers";
import { useLazyLoadingList } from "@/hooks/useLazyLoadingList";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import {
  getBrandFilterPanel,
  getBrandProductList,
  getBrandDetail,
} from "@/headless-artist-marketplace/actions/brand";
import { useBrandDetail } from "./useBrandDetail";
import { useSEODetails } from "@/hooks/useSEODetails";
import ProductListFilterPanelSkeleton from "../ProductList/Skeleton/ProductListFilterPanelSkeleton";
import ProductListNotFound from "../ProductList/ProductListNotFound";
import { FilterIcon } from "headless-ui-components/FilterPanel";
import { useAppConfig } from "headless-ui-components/contexts";

interface BrandListLayoutProps {
  brandId?: string;
  brandUrlKey?: string;
  searchParams: URLSearchParams;
  currencySettings: WidgetAPI.Currency;
  locale: string;
  productListInitialCategoriesShown: number;
  changeUrl: (url: string) => void;
  findCategoryById: (
    categories: CategoryType[],
    targetId: string
  ) => CategoryType | undefined;
  validateLocale: (locale: string) => string;
  defaultCurrency?: string;
}

const BrandListLayout = ({
  brandId,
  brandUrlKey,
  searchParams,
  currencySettings,
  locale,
  productListInitialCategoriesShown,
  changeUrl,
  findCategoryById,
  validateLocale,
  defaultCurrency,
}: BrandListLayoutProps) => {
  const { ImageComponent } = useAppConfig();
  const { generateFilterCriteria } = useBrandDetail(
    changeUrl,
    findCategoryById,
    validateLocale
  );
  const { storeDetails, localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  const previousSearchParamsRef = useRef<URLSearchParams | null>(null);
  const hasFetchedInitialData = useRef<boolean>(false);
  const [isFetchingInitialData, setIsFetchingInitialData] =
    useState<boolean>(false);
  const [brandDetail, setBrandDetail] =
    useState<ArtistMarketplaceAPI.GetBrandDetailResult | null>(null);
  const hasFetchedBrandDetailRef = useRef<boolean>(false);
  const productStateRef = useRef<{
    products: ProductAPI.Product[];
    pagination: {
      currentPage: number;
      total: number;
      limit: number;
      nextPage?: number;
    };
    isLoading: boolean;
    isLoadingMore: boolean;
    currentPage: number;
    hasMore: boolean;
  }>({
    products: [],
    pagination: {
      currentPage: 1,
      total: 0,
      limit: 12,
    },
    isLoading: true,
    isLoadingMore: false,
    currentPage: 1,
    hasMore: true,
  });

  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);

  const [filterState, setFilterState] = useState({
    keys: [] as string[],
    isLoading: true,
    response: {} as ArtistMarketplaceAPI.GetBrandFilterPanelResponse,
  });

  const [productState, setProductState] = useState({
    products: [] as ProductAPI.Product[],
    pagination: {
      currentPage: 1,
      total: 0,
      limit: 12,
      nextPage: undefined as number | undefined,
    },
    isLoading: true,
    isLoadingMore: false,
    currentPage: 1,
    hasMore: true,
  });

  useEffect(() => {
    productStateRef.current = productState;
  }, [productState]);

  // Fetch brand detail for SEO and breadcrumbs
  useEffect(() => {
    if (!brandUrlKey || hasFetchedBrandDetailRef.current) {
      return;
    }

    const fetchBrandDetail = async () => {
      try {
        hasFetchedBrandDetailRef.current = true;
        const response = await getBrandDetail({ urlKey: brandUrlKey });
        if (response?.data) {
          setBrandDetail(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch brand detail:", error);
      }
    };

    fetchBrandDetail();
  }, [brandUrlKey]);

  // Reset fetch flag when brandUrlKey changes
  useEffect(() => {
    hasFetchedBrandDetailRef.current = false;
  }, [brandUrlKey]);

  // Set SEO details when brand detail is available
  useEffect(() => {
    if (brandDetail?.artist) {
      const artistName = brandDetail.artist.name || brandUrlKey || "";
      setSEODetails({
        metaTitle: artistName,
        metaDescription: artistName,
        metaKeywords: artistName,
      });
    }
  }, [brandDetail, brandUrlKey, setSEODetails]);

  const currentView = useMemo(
    () => (isMobile() ? "list" : searchParams.get("view") ?? "grid"),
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
        ...Array.from(searchParams.entries())
          .filter(([key]) => key.startsWith("filters[") && key.endsWith("]"))
          .reduce((acc, [key]) => {
            const filterKey = key.slice(8, -1);
            if (!acc[filterKey]) {
              acc[filterKey] = searchParams.getAll(key);
            }
            return acc;
          }, {} as Filters),
      },
    }),
    [searchParams, currentRowsPerPage]
  );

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

  const filterCriteria = useMemo(
    () => ({
      ...generateFilterCriteria(parsedSearchParams.filters ?? {}),
    }),
    [parsedSearchParams.filters]
  );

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

      const filterResponse: ArtistMarketplaceAPI.GetBrandFilterPanelResponse =
        await getBrandFilterPanel({
          urlKey: brandUrlKey ?? "",
        });

      const updatedKeys =
        filterResponse.data?.filterSection
          ?.filter((item: CategoryAPI.FilterSection) => item.code)
          .map((item: CategoryAPI.FilterSection) => item.code) ?? [];

      setFilterState({
        response: filterResponse,
        keys: updatedKeys,
        isLoading: false,
      });
    } catch (error) {
      console.error("Failed to fetch filter panel:", error);
      setFilterState((prev) => ({ ...prev, isLoading: false }));
    }
  }, [brandId, brandUrlKey, storeDetails?.storeId]);

  const fetchProductData = useCallback(
    async (pageNumber: number = 1, append: boolean = false) => {
      try {
        if (append) {
          const currentState = productStateRef.current;
          const totalProducts = currentState.pagination.total || 0;
          const loadedProductsCount = currentState.products.length;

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
          setProductState((prev) => {
            const newState = {
              ...prev,
              isLoadingMore: true,
              products: prev.products,
            };
            productStateRef.current = newState;
            return newState;
          });
        } else {
          setProductState((prev) => {
            const newState = {
              ...prev,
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

        const response: ArtistMarketplaceAPI.GetBrandProductListResponse =
          await getBrandProductList({
            urlKey: brandUrlKey ?? "",
            pageNumber,
            pageSize: currentRowsPerPage,
            sortableAttribute: parsedSearchParams.sortableAttribute,
            sortOrder: parsedSearchParams.sortOrder,
            filterCriteria,
          });

        const newProducts = response.data.products;
        const pagination = response.data.pagination;

        const pageSize = pagination.limit || currentRowsPerPage;
        const totalProducts = pagination.total || 0;
        const loadedProductsCount = append
          ? productStateRef.current.products.length + newProducts.length
          : newProducts.length;

        const allProductsLoaded =
          totalProducts > 0 && loadedProductsCount >= totalProducts;

        const hasMoreProducts =
          !allProductsLoaded &&
          totalProducts > 0 &&
          (pagination.nextPage !== undefined
            ? pagination.nextPage > pagination.currentPage
            : pageNumber * pageSize < totalProducts);

        setProductState((prev) => {
          const updatedProducts = append
            ? [...prev.products, ...newProducts]
            : newProducts;

          const newState = {
            ...prev,
            products: updatedProducts,
            pagination: {
              ...pagination,
              nextPage: pagination.nextPage ?? undefined,
            },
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
      brandId,
      brandUrlKey,
      storeDetails?.storeId,
      currencySettings.default,
      currentRowsPerPage,
    ]
  );

  useEffect(() => {
    if (!brandId && !brandUrlKey) {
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

    if (!hasFetchedInitialData.current && !isFetchingInitialData) {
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
      setProductState((prev) => {
        const newState = {
          ...prev,
          products: prev.products,
          isLoading: true,
          isLoadingMore: false,
          currentPage: 1,
          hasMore: true,
        };
        productStateRef.current = newState;
        return newState;
      });
      fetchProductData(1, false);
    }
  }, [
    brandId,
    brandUrlKey,
    filtersAndSortingKey,
    fetchProductData,
    fetchFilterPanelData,
    searchParams,
    compareParamArrays,
    isFetchingInitialData,
  ]);

  const handleLoadMore = useCallback(() => {
    const state = productStateRef.current;
    const totalProducts = state.pagination.total || 0;
    const loadedProductsCount = state.products.length;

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

    return () => {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("scroll", handleScrollPrevent);
    };
  }, [isFilterSidebarOpen]);

  return (
    <>
      {!isDesktop() && (
        <div className="mb-6 xl:mb-10 flex gap-x-3 max-[767px]:border max-[767px]:border-slate-900 max-[767px]:rounded-full max-[767px]:p-3 max-[767px]:justify-center">
          <FilterIcon
            label={localization.products.filter}
            isOpen={isFilterSidebarOpen}
            onClick={() => setIsFilterSidebarOpen(true)}
            ImageComponent={ImageComponent}
            iconSrc="/images/icons/filter.svg"
            title={localization.products.filter}
          />
          <h1 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium">
            {brandDetail?.artist?.name}
          </h1>
        </div>
      )}
      <div className="flex flex-wrap" id="brand-list-layout">
        {filterState.isLoading ? (
          <ProductListFilterPanelSkeleton />
        ) : (
          <BrandListFilterPanel
            filterPanel={filterState.response}
            isFilterSidebarOpen={isFilterSidebarOpen}
            setIsFilterSidebarOpen={setIsFilterSidebarOpen}
            parsedSearchParams={parsedSearchParams}
            brandUrlKey={brandUrlKey ?? ""}
            currencySettings={currencySettings}
            locale={locale}
            productListInitialCategoriesShown={
              productListInitialCategoriesShown
            }
            changeUrl={changeUrl}
            findCategoryById={findCategoryById}
            validateLocale={validateLocale}
            defaultCurrency={defaultCurrency}
            isDesktop={() => isDesktop()}
          />
        )}
        {isFetchingInitialData ||
        (productState.isLoading && filterState.isLoading) ? (
          <div className="flex-1">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-64 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <BrandListSection
            products={productState.products}
            pagination={productState.pagination}
            sortingMethods={filterState.response?.data?.sortingMethods ?? []}
            isProductsLoading={productState.isLoading}
            isLoadingMore={productState.isLoadingMore}
            hasMore={productState.hasMore}
            setSentinelRef={setSentinelRef}
            changeUrl={changeUrl}
            findCategoryById={findCategoryById}
            validateLocale={validateLocale}
          />
        )}

        {!productState.isLoading &&
          !isFetchingInitialData &&
          productState.products.length === 0 && <ProductListNotFound />}

        {isFilterSidebarOpen && (
          <div
            className={`fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out ${
              isFilterSidebarOpen ? "opacity-60" : "opacity-0"
            }`}
          ></div>
        )}
      </div>
    </>
  );
};

export default BrandListLayout;
