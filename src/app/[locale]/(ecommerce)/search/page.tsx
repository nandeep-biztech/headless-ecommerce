import {
  fetchCategoryProducts,
  fetchProductFilterPanel,
} from "@/actions/products";
import Blog from "@/components/Blog";
import ProductListingLayout from "@/components/ProductListing/ProductListingLayout";
import { getLocaleDictionary } from "@/utils/dictionaries";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";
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
    <>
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
          searchNoResults: lDic.messages.search.searchNoResults,
          nowShoppingBy: lDic.products.nowShoppingBy,
          trendingCategories: lDic.products.trendingCategories,
          isNew: lDic.products.isNew,
          isOnSale: lDic.products.isOnSale,
          comingSoon: lDic.general.comingSoon,
        }}
        selectedCategory={null}
        appliedFilters={[]}
        isSearchPage={true}
      />
      <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <h2 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium pb-5 md:pb-8 xl:pb-[50px]">
            Frequently Asked Questions
          </h2>
          <Accordion.Root
            className="w-full"
            type="single"
            defaultValue="item-1"
            collapsible
          >
            <Accordion.Item
              value="item-1"
              className="overflow-hidden border-b first:border-t"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex items-center text-left justify-between w-full font-medium md:text-lg py-2.5 ">
                  Can banner stands be used outdoors?
                  <ChevronDownIcon
                    className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                    aria-hidden
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                <div className="pb-3">
                  Curabitur nisi. Phasellus blandit leo ut odio. Donec posuere
                  vulputate arcu. Donec mi odio, faucibus at, scelerisque quis,
                  convallis in,
                </div>
              </Accordion.Content>
            </Accordion.Item>
            <Accordion.Item
              value="item-2"
              className="overflow-hidden border-b first:border-t"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex items-center text-left justify-between w-full font-medium md:text-lg py-2.5 ">
                  Can banner stands be used outdoors?
                  <ChevronDownIcon
                    className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                    aria-hidden
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                <div className="pb-3">
                  Curabitur nisi. Phasellus blandit leo ut odio. Donec posuere
                  vulputate arcu. Donec mi odio, faucibus at, scelerisque quis,
                  convallis in,
                </div>
              </Accordion.Content>
            </Accordion.Item>
            <Accordion.Item
              value="item-3"
              className="overflow-hidden border-b first:border-t"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex items-center text-left justify-between w-full font-medium md:text-lg py-2.5 ">
                  Can banner stands be used outdoors?
                  <ChevronDownIcon
                    className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                    aria-hidden
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                <div className="pb-3">
                  Curabitur nisi. Phasellus blandit leo ut odio. Donec posuere
                  vulputate arcu. Donec mi odio, faucibus at, scelerisque quis,
                  convallis in,
                </div>
              </Accordion.Content>
            </Accordion.Item>
          </Accordion.Root>
        </div>
      </div>
      <Blog
        localization={{
          blogs: lDic.general.blogs,
          categories: lDic.general.categories,
          readMore: lDic.general.readMore,
          viewAllBlogs: lDic.general.viewAllBlogs,
        }}
        containerClass="container-small"
      />
    </>
  );
};

export default CatalogSearchPage;
