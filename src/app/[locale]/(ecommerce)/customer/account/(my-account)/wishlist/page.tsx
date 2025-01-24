"use client";

import { getWishlist } from "@/actions/wishlist";
import ProductListNotFound from "@/components/ProductList/ProductListNotFound";
import { DEFAULT_IMAGE_PATH } from "@/constants/imagePaths";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { usePagination } from "@/hooks/usePagination";
import { View } from "@/types/productList.types";
import ProductListService from "@/services/ProductListService";
import { getProductDetailUrl } from "@/utils/category";
import { ProductAPI } from "headless-api-wrapper-types";
import {
  Pagination,
  ProductListView,
  ProductListViewSelection,
} from "headless-ui-components";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useContext, useMemo, useEffect, useState } from "react";
import ProductListSectionSkeleton from "@/components/ProductList/Skeleton/ProductListSectionSkeleton";
import { generateUUID } from "@/utils/helpers";

const MyAccountWishlist = () => {
  const router = useRouter();
  const { localization, storeURL } = useContext(LocalizationContext);
  const searchParams = useSearchParams();

  const currentView = useMemo(
    () => searchParams.get("view") ?? "grid",
    [searchParams]
  );

  const currentPage = useMemo(
    () => Number(searchParams.get("pageNumber")) || 1,
    [searchParams]
  );

  const [wishlistState, setWishlistState] = useState({
    items: [] as ProductAPI.Product[],
    pagination: {} as ProductAPI.Pagination,
    isLoading: true,
  });

  useEffect(() => {
    const fetchWishlist = async () => {
      setWishlistState((prev) => ({ ...prev, isLoading: true }));
      const response = await getWishlist();
      setWishlistState({
        items: response?.data?.items ?? [],
        pagination: response?.data?.pagination ?? ({} as ProductAPI.Pagination),
        isLoading: false,
      });
    };

    fetchWishlist();
  }, [currentPage]);

  const handleViewChange = useCallback(
    (view: string) =>
      ProductListService.handleProductViewSelection(searchParams, view),
    [searchParams]
  );

  const { startItem, endItem, totalPages } = usePagination({
    currentPage,
    itemsPerPage: wishlistState.pagination.limit,
    total: wishlistState.pagination.total,
  });

  const handlePageChange = useCallback(
    (page: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("pageNumber", page.toString());
      router.push(`?${decodeURI(params.toString())}`);
    },
    [router, searchParams]
  );

  return (
    <div className="border rounded-lg p-4 lg:p-7">
      <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex justify-between flex-wrap max-[767px]:relative">
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">
          {localization.customer.account.wishlist}
        </h3>
        <div className="flex items-center justify-end">
          <div className="flex flex-wrap gap-2 *:max-[767px]:w-full mt-2 md:mt-0">
            <button
              title="Proceed To Checkout"
              className="btn btn-primary uppercase bg-transparent !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08]"
            >
              <i className="fa-solid fa-share-nodes me-2"></i>
              <span>share wishlist</span>
            </button>
            <button
              title="Proceed To Checkout"
              className="btn btn-primary uppercase bg-transparent !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08]"
            >
              <i className="fa-solid fa-plus me-2"></i>
              <span>add all to cart</span>
            </button>
          </div>
          <ProductListViewSelection
            containerClassName="ms-3 ps-3 md:border-l max-[767px]:absolute max-[767px]:top-0 max-[767px]:right-0"
            view={currentView}
            onViewChange={handleViewChange}
            localization={{
              gridView: localization.products.gridView,
              listView: localization.products.listView,
            }}
          />
        </div>
      </div>
      {wishlistState.isLoading ? (
        <ProductListSectionSkeleton
          view={currentView as View}
          displayPaginationSkeleton={false}
          displayListHeaderSkeleton={false}
        />
      ) : (
        <>
          {wishlistState.items.length > 0 ? (
            <ProductListView
              view={currentView}
              products={wishlistState.items}
              productCardConfig={{
                defaultImagePath: DEFAULT_IMAGE_PATH,
                ImageComponent: Image,
                LinkComponent: Link,
                imageWidth: 200,
                imageHeight: 200,
                localization: {
                  isNew: localization.products.isNew,
                  isOnSale: localization.products.isOnSale,
                },
                ratingConfig: {
                  emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
                  fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
                  fractions: 0.1,
                  readonly: true,
                },
                productDetailURL: getProductDetailUrl(storeURL),
                wishlistButtonConfig: {
                  title: localization.products.removeFromWishlist,
                  visibleOnHover: false,
                  icon: (
                    <i className="fa-solid fa-heart text-red-500 transition-all duration-300 ease-in group-hover/wishlist:text-red-500" />
                  ),
                },
                shopNowButtonConfig: {
                  title: localization.products.shopNow,
                },
                product: {} as ProductAPI.Product,
              }}
            />
          ) : (
            <ProductListNotFound />
          )}
        </>
      )}
      {wishlistState.isLoading ? (
        <div className="border-t mt-4 lg:mt-7 pt-3 lg:pt-5 flex justify-between flex-wrap max-[767px]:relative">
          <div className="flex items-center md:w-1/2">
            <div className="bg-gray-300 animate-pulse h-9 rounded-md w-5/6"></div>
          </div>
          <div className="flex justify-center gap-x-2">
            {Array.from({ length: 5 }, () => generateUUID()).map((id) => (
              <div
                key={id}
                className="bg-gray-300 animate-pulse w-10 h-10 rounded-md"
              ></div>
            ))}
          </div>
        </div>
      ) : (
        <div className="border-t mt-4 lg:mt-7 pt-3 lg:pt-5 flex justify-between flex-wrap max-[767px]:relative">
          <p className="text-lightgray leading-6 ps-3 ms-3 hidden lg:block">
            {localization.pagination.showing} {startItem}–{endItem}{" "}
            {localization.pagination.of} {wishlistState.pagination.total}{" "}
            {localization.pagination.results}
          </p>
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              localization={{
                prevLabel: localization.pagination.prevLabel,
                nextLabel: localization.pagination.nextLabel,
              }}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default MyAccountWishlist;
