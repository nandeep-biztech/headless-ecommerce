import {
  fetchCategoryProducts,
  fetchProductFilterPanel,
} from "@/actions/products";
import ProductListingLayout from "@/components/ProductListing/ProductListingLayout";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { ProductAPI } from "headless-api-wrapper-types";

type SearchPageProps = Readonly<{
  params: { locale: string };
  searchParams: { searchText?: string; pageNumber?: number };
}>;

const CatalogSearchPage = async ({
  params: { locale },
  searchParams: { searchText = "", pageNumber = 1 },
}: SearchPageProps) => {
  const lDic = await getLocaleDictionary();

  const title = searchText
    ? `${lDic.messages.search.searchResultsFor} "${searchText}"`
    : lDic.messages.search.searchResults;

  const filterPanel = await fetchProductFilterPanel({
    searchText,
  });

  const products = await fetchCategoryProducts({
    searchText,
    pageNumber,
  });

  return (
    <ProductListingLayout
      title={title}
      trendingCategories={filterPanel?.data?.trendingCategories ?? []}
      breadcrumbItems={[
        { label: lDic.general.home, href: `/${locale}` },
        { label: title, href: "" },
      ]}
      filterSection={filterPanel?.data?.filterSection ?? []}
      sortingMethods={filterPanel?.data?.sortingMethods ?? []}
      products={products.data?.products || []}
      pagination={
        products.data?.pagination || {
          ...({} as ProductAPI.Pagination),
        }
      }
      localization={{
        shopNow: lDic.products.shopNow,
        addToWishlist: lDic.products.addToWishlist,
        prevLabel: lDic.pagination.prevLabel,
        nextLabel: lDic.pagination.nextLabel,
        showing: lDic.pagination.showing,
        of: lDic.pagination.of,
        results: lDic.pagination.results,
        gridView: lDic.products.gridView,
        listView: lDic.products.listView,
        filter: lDic.products.filter,
        searchNoResults: lDic.messages.search.noResults,
        nowShoppingBy: lDic.products.nowShoppingBy,
        trendingCategories: lDic.products.trendingCategories,
        isNew: lDic.products.isNew,
        isOnSale: lDic.products.isOnSale,
      }}
      selectedCategory={null}
      appliedFilters={[]}
      isSearchPage={true}
    />
  );
};

export default CatalogSearchPage;
