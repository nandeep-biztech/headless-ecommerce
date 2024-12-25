import {
  fetchBreadcrumbCategories,
  fetchFilterPanel,
  fetchProducts,
} from "@/actions/productList";
import ProductListingLayout from "@/components/ProductListing/ProductListingLayout";
import { DEFAULT_PAGINATION_LIMIT } from "@/constants";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { CategoryAPI } from "headless-api-wrapper-types";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import Image from "next/image";

type CategoryPageProps = Readonly<{
  params: { locale: string; url_key: string };
  searchParams: { searchText?: string; pageNumber?: number };
}>;

const CategoryPage = async ({
  params: { locale, url_key },
  searchParams: { searchText = "", pageNumber = 1 },
}: CategoryPageProps) => {
  const lDic = await getLocaleDictionary();

  const breadcrumbCategories: CategoryAPI.BreadcrumbCategoryResponse =
    await fetchBreadcrumbCategories(url_key);

  const getBreadcrumbItems = (
    breadcrumbs: CategoryAPI.Breadcrumb[],
    locale: string
  ) => {
    return [
      { label: lDic.general.home, href: `/${locale}` },
      ...breadcrumbs.map(({ name, urlKey }) => ({
        label: name,
        href: `/${locale}/category/${urlKey}`,
      })),
    ];
  };

  const filterPanel = await fetchFilterPanel(
    breadcrumbCategories.data?.categoryDetail.id ?? null
  );

  const products = await fetchProducts(
    breadcrumbCategories.data?.categoryDetail.id ?? null,
    pageNumber,
    searchText,
    filterPanel?.data?.sortingMethods[0]?.value ?? undefined,
    "ASC"
  );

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
            currentPage: 1,
            total: 0,
            limit: DEFAULT_PAGINATION_LIMIT,
            nextPage: undefined,
          }
        }
        appliedFilters={[]}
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
          searchTextTooShort: lDic.messages.search.textTooShort,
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
      <section>
        <div className="container container-small">
          <div className="mb-4 xl:mb-8 flex items-center justify-between">
            <h5 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium  text-center">
              Blogs
            </h5>
            <button
              title="Proceed To Checkout"
              className="btn btn-primary uppercase bg-transparent !px-6 border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
            >
              <span>View All Blogs</span>
              <i className="fa fa-chevron-right ml-4 text-[12px]"></i>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            <div className="">
              <a
                href="/home"
                className="block group"
                title="10 Creative Ways to Use Custom Inflatables for Impactful
            Marketing"
              >
                <div className="h-[300px] 3xl:h-[330px]  group overflow-hidden rounded-2xl mb-3">
                  <Image
                    className="object-cover rounded-xl text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                    src="/images/blog-1.jpg"
                    title="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                    alt="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                    width="416"
                    height="330"
                  />
                </div>
                <p className="text-lightgray text-sm leading-6">
                  Categories: Printing / 20 Jan, 2018
                </p>
                <p
                  title="10 Creative Ways to Use Custom Inflatables for Impactful
            Marketing"
                  className="line-clamp-2	lg:text-lg lg:leading-7 font-medium mb-2 mt-1 text-slate-900 decoration-transparent hover:underline hover:decoration-slate-900 transition duration-300 ease-in"
                >
                  10 Creative Ways to Use Custom Inflatables for Impactful
                  Marketing
                </p>
                <button
                  title="READ More"
                  className="text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in"
                >
                  Read More
                </button>
              </a>
            </div>
            <div className="">
              <a
                href="/home"
                className="block group"
                title="10 Creative Ways to Use Custom Inflatables for Impactful
            Marketing"
              >
                <div className="h-[300px] 3xl:h-[330px]  group overflow-hidden rounded-2xl mb-3">
                  <Image
                    className="object-cover rounded-xl text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                    src="/images/blog-2.jpg"
                    title="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                    alt="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                    width="416"
                    height="330"
                  />
                </div>
                <p className="text-lightgray text-sm leading-6">
                  Categories: Printing / 20 Jan, 2018
                </p>
                <p
                  title="10 Creative Ways to Use Custom Inflatables for Impactful
            Marketing"
                  className="line-clamp-2	lg:text-lg lg:leading-7 font-medium mb-2 mt-1 text-slate-900 decoration-transparent hover:underline hover:decoration-slate-900 transition duration-300 ease-in"
                >
                  10 Creative Ways to Use Custom Inflatables for Impactful
                  Marketing
                </p>
                <button
                  title="READ More"
                  className="text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in"
                >
                  Read More
                </button>
              </a>
            </div>
            <div className="">
              <a
                href="/home"
                className="block group"
                title="10 Creative Ways to Use Custom Inflatables for Impactful
            Marketing"
              >
                <div className="h-[300px] 3xl:h-[330px]  group overflow-hidden rounded-2xl mb-3">
                  <Image
                    className="object-cover rounded-xl text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                    src="/images/blog-3.jpg"
                    title="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                    alt="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                    width="416"
                    height="330"
                  />
                </div>
                <p className="text-lightgray text-sm leading-6">
                  Categories: Printing / 20 Jan, 2018
                </p>
                <p
                  title="10 Creative Ways to Use Custom Inflatables for Impactful
            Marketing"
                  className="line-clamp-2	lg:text-lg lg:leading-7 font-medium mb-2 mt-1 text-slate-900 decoration-transparent hover:underline hover:decoration-slate-900 transition duration-300 ease-in"
                >
                  10 Creative Ways to Use Custom Inflatables for Impactful
                  Marketing
                </p>
                <button
                  title="READ More"
                  className="text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in"
                >
                  Read More
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CategoryPage;
