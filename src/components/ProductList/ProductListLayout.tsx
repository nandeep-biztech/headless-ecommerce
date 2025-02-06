"use client";

import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import { Breadcrumb, FilterIcon } from "headless-ui-components";
import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
  useContext,
} from "react";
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
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";

interface ProductListLayoutProps {
  breadcrumbItems: BreadcrumbItem[];
  categoryDetail?: CategoryAPI.CategoryDetail;
  isCategoryPage?: boolean;
  isCategoryDetailLoading?: boolean;
  isSearchPage?: boolean;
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
}: ProductListLayoutProps) => {
  const { localization } = useContext(LocalizationContext);

  // URL and Search Parameters
  const searchParams = useSearchParams();
  const searchText = searchParams.get("searchText") ?? "";
  const previousSearchParamsRef = useRef<URLSearchParams | null>(null);

  // UI State
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);

  // Data States
  const [filterState, setFilterState] = useState({
    keys: [] as string[],
    isLoading: true,
    response: {} as CategoryAPI.ListingFilterSectionResponse,
  });

  const [productState, setProductState] = useState({
    products: [] as ProductAPI.Product[],
    pagination: {} as ProductAPI.Pagination,
    isLoading: true,
  });

  // Derived/Computed Values
  const searchPageTitle = searchText
    ? `${localization.messages.search.searchResultsFor} "${searchText}"`
    : localization.messages.search.searchResults;

  const pageTitle = useMemo(() => {
    if (isCategoryPage) return categoryDetail?.name;
    if (isSearchPage) return searchPageTitle;
  }, [isCategoryPage, isSearchPage, categoryDetail?.name, searchPageTitle]);

  const parsedSearchParams: SearchParams = useMemo(
    () => ({
      searchText: searchParams.get("searchText") ?? "",
      pageNumber: Number(searchParams.get("pageNumber")) || 1,
      sortableAttribute: searchParams.get("sortableAttribute") ?? "",
      sortOrder: searchParams.get("sortOrder") ?? "",
      filters: {
        ...filterState.keys.reduce((acc, key) => {
          const values = searchParams.getAll(`filters[${key}]`);
          if (values.length > 0) acc[key] = values;
          return acc;
        }, {} as Filters),
        ...(searchParams.getAll("filters[category_id]").length > 0 && {
          category_id: searchParams.getAll("filters[category_id]"),
        }),
      },
    }),
    [searchParams, filterState.keys]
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

  useEffect(() => {
    if (
      (isCategoryPage && !categoryDetail?.id) ||
      (isSearchPage && !searchText)
    )
      return;

    const fetchFilterPanelData = async () => {
      try {
        setFilterState((prev) => ({ ...prev, isLoading: true }));
        const startTime = performance.now(); // Capture start time
        const filterResponse: CategoryAPI.ListingFilterSectionResponse =
          await fetchClient.endpoint(API_ROUTES.GET_CATEGORY_FILTER_PANEL).get({
            ...(categoryDetail?.id && { categoryId: categoryDetail?.id }),
            ...(searchText && { searchText }),
          });
        const endTime = performance.now(); // Capture end time
        const timeTaken = ((endTime - startTime) / 1000).toFixed(2); // Convert to seconds and round to 2 decimal places
        console.log(`fetchFilterPanelData : ${timeTaken} seconds`);

        setFilterState({
          response: filterResponse,
          keys:
            filterResponse.data?.filterSection
              ?.filter((item) => item.code)
              .map((item) => item.code) ?? [],
          isLoading: false,
        });
      } catch (error) {
        console.error("Failed to fetch filter panel:", error);
        setFilterState((prev) => ({ ...prev, isLoading: false }));
      }
    };

    fetchFilterPanelData();
  }, [categoryDetail?.id, searchText, isCategoryPage, isSearchPage]);

  const fetchProductData = useCallback(async () => {
    try {
      setProductState((prev) => ({ ...prev, isLoading: true }));
      const startTime = performance.now(); // Capture start time

      const productResponse: ProductAPI.ProductListResponse = await fetchClient
        .endpoint(API_ROUTES.GET_CATEGORY_PRODUCTS)
        .get({
          categoryId: categoryDetail?.id,
          pageNumber: parsedSearchParams.pageNumber,
          searchText: parsedSearchParams.searchText,
          sortableAttribute: parsedSearchParams.sortableAttribute,
          sortOrder: parsedSearchParams.sortOrder,
          filterCriteria,
        });

      const endTime = performance.now(); // Capture end time
      const timeTaken = ((endTime - startTime) / 1000).toFixed(2); // Convert to seconds and round to 2 decimal places
      console.log(`fetchProductData : ${timeTaken} seconds`);

      setProductState({
        products: productResponse?.data?.products ?? [],
        pagination:
          productResponse?.data?.pagination ?? ({} as ProductAPI.Pagination),
        isLoading: false,
      });
    } catch (error) {
      console.error("Failed to fetch products:", error);
      setProductState((prev) => ({ ...prev, isLoading: false }));
    }
  }, [parsedSearchParams, filterCriteria, categoryDetail?.id]);

  useEffect(() => {
    if (filterState.isLoading) return;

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

    if (
      (isCategoryPage && !categoryDetail?.id) ||
      (isSearchPage && !searchText) ||
      (changedKeys.length === 1 && changedKeys.includes("view"))
    ) {
      return;
    }

    fetchProductData();
  }, [
    filterState.isLoading,
    categoryDetail?.id,
    isCategoryPage,
    isSearchPage,
    searchText,
    filterState.keys,
    searchParams,
    parsedSearchParams,
    compareParamArrays,
    fetchProductData,
  ]);

  useEffect(() => {
    const handleScroll = (event: Event) => {
      event.preventDefault();
    };

    if (isFilterSidebarOpen) {
      document.body.classList.add("overflow-hidden");
      window.addEventListener("scroll", handleScroll, { passive: false });
    } else {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("scroll", handleScroll);
    }

    // Cleanup function to remove the class and event listener when the component unmounts
    return () => {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isFilterSidebarOpen]);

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
        <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
        <section className="product-list pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
          <div className="container container-small">
            <div className="mb-6 xl:mb-10 flex gap-x-3 max-[767px]:border max-[767px]:border-slate-900 max-[767px]:rounded-full max-[767px]:p-3 max-[767px]:justify-center">
              <h1 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium">
                {pageTitle}
              </h1>
            </div>
            <ProductListNotFound />
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {isCategoryDetailLoading ? (
        <ProductListBreadcrumbsSkeleton />
      ) : (
        <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      )}
      <section className="product-list pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          {isCategoryDetailLoading ? (
            <div className="mb-6 xl:mb-10 max-[767px]:justify-center">
              <div className="bg-gray-300 skeleton h-10 md:h-14 rounded-md w-full md:w-96 mt-2"></div>
            </div>
          ) : (
            <div className="mb-6 xl:mb-10 flex gap-x-3 max-[767px]:border max-[767px]:border-slate-900 max-[767px]:rounded-full max-[767px]:p-3 max-[767px]:justify-center">
              <FilterIcon
                label={localization.products.filter}
                isOpen={isFilterSidebarOpen}
                onClick={() => setIsFilterSidebarOpen(true)}
                ImageComponent={Image}
                iconSrc="/images/icons/filter.svg"
                title={localization.products.filter}
              />
              <h1 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium">
                {pageTitle}
              </h1>
            </div>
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
              />
            )}
            {productState.isLoading ? (
              <ProductListSectionSkeleton
                view={searchParams.get("view") as View}
              />
            ) : (
              <>
                {productState.products.length > 0 ? (
                  <ProductListSection
                    products={productState.products}
                    pagination={productState.pagination}
                    sortingMethods={
                      filterState.response?.data?.sortingMethods ?? []
                    }
                    categoryId={categoryDetail?.id}
                  />
                ) : (
                  <ProductListNotFound />
                )}
              </>
            )}
          </div>
          {isFilterSidebarOpen && (
            <div
              className={`fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out ${
                isFilterSidebarOpen ? "opacity-60" : "opacity-0"
              }`}
            ></div>
          )}
        </div>
      </section>
    </>
  );
};

export default ProductListLayout;
