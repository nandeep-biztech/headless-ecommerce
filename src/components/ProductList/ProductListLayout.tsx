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
import { SearchParams } from "@/types/productList.types";
import ProductListNotFound from "./ProductListNotFound";

interface ProductListLayoutProps {
  breadcrumbItems: { label: string; href: string }[];
  categoryDetail: CategoryAPI.CategoryDetail;
  localization: Dictionary;
  filterPanel: CategoryAPI.ListingFilterSectionResponse;
  searchParams: SearchParams;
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
                  <ProductListNotFound localization={localization} />
                )}
              </div>
              {isFilterSidebarOpen && (
                <div
                  className={`fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out ${
                    isFilterSidebarOpen ? "opacity-60" : "opacity-0"
                  }`}
                ></div>
              )}
            </>
          ) : (
            <ProductListNotFound localization={localization} />
          )}
        </div>
      </section>
    </>
  );
};

export default ProductListLayout;
