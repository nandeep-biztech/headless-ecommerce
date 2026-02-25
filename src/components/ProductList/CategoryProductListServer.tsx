import { fetchCategoryDetails } from "@/actions/categories";
import { fetchCategoryProducts, fetchProductFilterPanel } from "@/actions/products";
import { DEFAULT_ROWS_PER_PAGE_FOR_PRODUCT_GRID } from "@/constants";
import CategoryProductList from "./CategoryProductList";
import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import { getCurrentStoreURL } from "@/utils/store";

interface CategoryProductListServerProps {
  urlKey: string;
  searchParams?: {
    pageNumber?: string;
    sortableAttribute?: string;
    sortOrder?: string;
    pageSize?: string;
    view?: string;
    [key: string]: string | string[] | undefined;
  };
}

export default async function CategoryProductListServer({
  urlKey,
  searchParams = {},
}: CategoryProductListServerProps) {
  // Fetch store URL for breadcrumbs
  const storeURL = await getCurrentStoreURL();

  // Fetch category details
  const categoryResponse = await fetchCategoryDetails({ categoryUrl: urlKey });
  const categoryDetail = categoryResponse?.data?.categoryDetail ?? ({} as CategoryAPI.CategoryDetail);
  const breadcrumbs = categoryResponse?.data?.breadcrumbs ?? [];

  // If category not found, return early
  if (!categoryDetail?.id) {
    return (
      <CategoryProductList
        urlKey={urlKey}
        initialCategoryDetail={categoryDetail}
        initialBreadcrumbs={breadcrumbs}
        initialProducts={[]}
        initialPagination={{} as ProductAPI.Pagination}
        initialFilterPanel={{} as CategoryAPI.ListingFilterSectionResponse}
        storeURL={storeURL}
      />
    );
  }

  // Parse search params for initial product fetch
  const pageNumber = Number(searchParams.pageNumber) || 1;
  const pageSize = Number(searchParams.pageSize) || DEFAULT_ROWS_PER_PAGE_FOR_PRODUCT_GRID;
  const sortableAttribute = searchParams.sortableAttribute ?? "";
  const sortOrder = searchParams.sortOrder ?? "";
  const searchText = typeof searchParams.searchText === "string" ? searchParams.searchText : "";

  // Parse filters from search params
  const filters: Record<string, string[]> = {};
  Object.entries(searchParams).forEach(([key, value]) => {
    if (key.startsWith("filters[") && key.endsWith("]")) {
      const filterKey = key.slice(8, -1); // Remove 'filters[' and ']'
      if (Array.isArray(value)) {
        filters[filterKey] = value;
      } else if (value) {
        filters[filterKey] = [value];
      }
    }
  });

  // Generate filter criteria
  const filterCriteria: Record<string, string> = {};
  Object.entries(filters).forEach(([key, values]) => {
    if (values.length > 0) {
      if (key === "price") {
        filterCriteria[key] = values
          .map(Number)
          .sort((a, b) => a - b)
          .join(",");
      } else {
        filterCriteria[key] = values.join(",");
      }
    }
  });

  // Fetch initial product list and filter panel in parallel
  const [productResponse, filterPanelResponse] = await Promise.all([
    fetchCategoryProducts({
      categoryId: categoryDetail.id,
      pageNumber,
      pageSize,
      searchText,
      sortableAttribute,
      sortOrder,
      filterCriteria: Object.keys(filterCriteria).length > 0 ? filterCriteria : undefined,
      urlKey,
    }),
    fetchProductFilterPanel({
      categoryId: categoryDetail.id,
      searchText,
    }),
  ]);

  const products = productResponse?.data?.products ?? [];
  const pagination = productResponse?.data?.pagination ?? ({} as ProductAPI.Pagination);
  const filterPanel = filterPanelResponse ?? ({} as CategoryAPI.ListingFilterSectionResponse);

  return (
    <CategoryProductList
      urlKey={urlKey}
      initialCategoryDetail={categoryDetail}
      initialBreadcrumbs={breadcrumbs}
      initialProducts={products}
      initialPagination={pagination}
      initialFilterPanel={filterPanel}
      storeURL={storeURL}
    />
  );
}

