"use client";

import { Dictionary } from "@/app/dictionaries/types";
import { CategoryAPI, ProductAPI } from "headless-api-wrapper-types";
import { Breadcrumb, FilterIcon } from "headless-ui-components";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ProductListFilterPanel from "./ProductListFilterPanel";
import ProductListSection from "./ProductListSection";
import { usePathname } from "next/navigation";

interface ProductListLayoutProps {
  breadcrumbItems: { label: string; href: string }[];
  categoryDetail: CategoryAPI.CategoryDetail;
  localization: Dictionary;
  filterPanel: CategoryAPI.ListingFilterSectionResponse;
  searchParams: {
    view?: string;
    searchText?: string;
    pageNumber?: number;
    sortableAttribute?: string;
    sortOrder?: string;
    filters?: Record<string, (string | number[])[]>;
  };
  products: ProductAPI.Product[];
  pagination: ProductAPI.Pagination;
}

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const ProductListLayout = ({
  breadcrumbItems,
  categoryDetail,
  localization,
  filterPanel,
  searchParams,
  products,
  pagination,
}: ProductListLayoutProps) => {
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] =
    useState<boolean>(false);
  const pathname = usePathname();
  const isSearchPage = pathname.includes("search");
  const isCategoryPage = pathname.includes("category");
  const searchPageTitle = searchParams.searchText
    ? `${localization.messages.search.searchResultsFor} "${searchParams.searchText}"`
    : localization.messages.search.searchResults;

  return (
    <>
      <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      <section className="product-list pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          {(isCategoryPage && Object.keys(categoryDetail).length) ||
          (isSearchPage && searchParams.searchText?.length !== 0) ? (
            <>
              <div className="mb-6 xl:mb-10 flex gap-x-3 max-[767px]:border max-[767px]:border-slate-900 max-[767px]:rounded-full max-[767px]:p-3 max-[767px]:justify-center">
                <FilterIcon
                  label={localization.general.filter}
                  isOpen={isFilterSidebarOpen}
                  onClick={() => setIsFilterSidebarOpen(true)}
                  ImageComponent={Image}
                  iconSrc="/images/icons/filter.svg"
                />
                <h1 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium">
                  {isCategoryPage ? categoryDetail.name : searchPageTitle}
                </h1>
              </div>
              <div className="flex flex-wrap">
                <ProductListFilterPanel
                  filterPanel={filterPanel}
                  isFilterSidebarOpen={isFilterSidebarOpen}
                  localization={localization}
                  setIsFilterSidebarOpen={setIsFilterSidebarOpen}
                  selectedCategory={categoryDetail}
                  searchParams={searchParams}
                />
                {products.length > 0 ? (
                  <ProductListSection
                    products={products}
                    localization={localization}
                    searchParams={searchParams}
                    pagination={pagination}
                    sortingMethods={filterPanel.data?.sortingMethods ?? []}
                  />
                ) : (
                  <div className="flex flex-col items-center mt-6 pt-6 mb-6 xl:mb-10 2xl:mb-14">
                    <Image
                      className="w-[300px] h-[300px]"
                      src="/images/empty-product.svg"
                      title="Rectangle Flags"
                      alt="Rectangle Flags"
                      width={300}
                      height={300}
                    />
                    <p className="pt-6 mt-6 text-xl font-semibold">
                      {localization.general.comingSoon}
                    </p>
                    <p className="text-lightgray mt-1">
                      {localization.messages.search.searchNoResults}
                    </p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center mt-6 pt-6 mb-6 xl:mb-10 2xl:mb-14">
              <Image
                className="w-[300px] h-[300px]"
                src="/images/empty-product.svg"
                title="Rectangle Flags"
                alt="Rectangle Flags"
                width={300}
                height={300}
              />
              <p className="pt-6 mt-6 text-xl font-semibold">
                {localization.general.comingSoon}
              </p>
              <p className="text-lightgray mt-1">
                {localization.messages.search.searchNoResults}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default ProductListLayout;
