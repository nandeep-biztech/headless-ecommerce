import { fetchCategoryProducts } from "@/actions/products";
import ProductListingLayout from "@/components/ProductListing/ProductListingLayout";
import { DEFAULT_PAGINATION_LIMIT } from "@/constants";
import { getLocaleDictionary } from "@/utils/dictionaries";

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

  const products = await fetchCategoryProducts({
    searchText,
    pageNumber,
  });

  return (
    <ProductListingLayout
      title={title}
      trendingCategories={[]}
      breadcrumbItems={[
        { label: lDic.general.home, href: `/${locale}` },
        { label: title, href: "" },
      ]}
      products={products.data?.products || []}
      pagination={
        products.data?.pagination || {
          currentPage: 1,
          total: 0,
          limit: DEFAULT_PAGINATION_LIMIT,
          nextPage: undefined,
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
      filterSection={[]}
      sortingMethods={[]}
      selectedCategory={null}
      appliedFilters={[]}
    />
  );
};

export default CatalogSearchPage;
