import ProductListingLayout from "@/components/ProductListing/ProductListingLayout";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import Blog from "@/components/Blog";
import { fetchCategoryDetails } from "@/actions/categories";
import {
  fetchCategoryProducts,
  fetchProductFilterPanel,
} from "@/actions/products";

type CategoryPageProps = Readonly<{
  params: {
    locale: string;
    url_key: string;
  };
  searchParams: {
    view?: "grid" | "list";
    searchText?: string;
    pageNumber?: number;
    sortableAttribute?: string;
    sortOrder?: string;
  };
}>;

const CategoryPage = async ({
  params: { locale, url_key },
  searchParams: {
    searchText = "",
    pageNumber = 1,
    sortableAttribute,
    sortOrder,
  },
}: CategoryPageProps) => {
  const lDic = await getLocaleDictionary();

  const breadcrumbCategories: CategoryAPI.BreadcrumbCategoryResponse =
    await fetchCategoryDetails({ categoryUrl: url_key });

  const getBreadcrumbItems = (
    breadcrumbs: CategoryAPI.Breadcrumb[],
    locale: string
  ) => {
    return [
      { label: lDic.general.home, href: `/${locale}` },
      ...(breadcrumbs.length > 0
        ? breadcrumbs.map(({ name, urlKey }) => ({
            label: name,
            href: `/${locale}/category/${urlKey}`,
          }))
        : [
            {
              label: url_key,
              href: `/${locale}/category/${url_key}`,
            },
          ]),
    ];
  };

  const filterPanel = await fetchProductFilterPanel({
    categoryId: breadcrumbCategories.data?.categoryDetail.id ?? undefined,
  });

  const products = await fetchCategoryProducts({
    categoryId: breadcrumbCategories.data?.categoryDetail.id ?? undefined,
    pageNumber,
    searchText,
    sortableAttribute,
    sortOrder,
  });

  return (
    <>
      <ProductListingLayout
        title={breadcrumbCategories.data?.categoryDetail?.name ?? ""}
        trendingCategories={filterPanel?.data?.trendingCategories ?? []}
        filterSection={filterPanel?.data?.filterSection ?? []}
        sortingMethods={filterPanel?.data?.sortingMethods ?? []}
        selectedCategory={breadcrumbCategories.data?.categoryDetail ?? null}
        breadcrumbItems={getBreadcrumbItems(
          breadcrumbCategories.data?.breadcrumbs ?? [],
          locale
        )}
        products={products.data?.products || []}
        pagination={
          products.data?.pagination || {
            ...({} as ProductAPI.Pagination),
          }
        }
        appliedFilters={[
          {
            type: "Price",
            value: "$20 — $940",
          },
          {
            type: "Discount",
            value: "50% and above",
          },
        ]}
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

export default CategoryPage;
