"use client";

import { DEFAULT_IMAGE_PATH } from "@/constants/imagePaths";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { usePagination } from "@/hooks/usePagination";
import { View } from "@/types/productList.types";
import ProductListService from "@/services/ProductListService";
import { getProductDetailUrl } from "@/utils/category";
import { ProductAPI, WishlistAPI } from "headless-api-wrapper-types";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { Pagination } from "headless-ui-components/Utilities";
import {
  ProductListView,
  ProductListViewSelection,
} from "headless-ui-components/ProductList";
import { ShareWishlist } from "headless-ui-components/Account";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useContext, useMemo, useEffect, useState } from "react";
import ProductListSectionSkeleton from "@/components/ProductList/Skeleton/ProductListSectionSkeleton";
import { generateUUID } from "@/utils/helpers";
import EmptyWishlist from "./EmptyWishlist";
import { useWishlist } from "@/hooks/useWishlist";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";

const MyAccountWishlist = () => {
  const router = useRouter();
  const { localization, storeURL } = useContext(LocalizationContext);
  const searchParams = useSearchParams();
  const { alert, clearAlert, removeItemFromWishlist } = useWishlist();
  const [wishlistItemIds, setWishlistItemIds] = useState<
    Record<string, number>
  >({});

  const currentView = useMemo(
    () => searchParams.get("view") ?? "grid",
    [searchParams]
  );

  const currentPage = useMemo(
    () => Number(searchParams.get("pageNumber")) || 1,
    [searchParams]
  );

  const [wishlistState, setWishlistState] = useState<{
    items: WishlistAPI.WishlistItem[] | undefined;
    products: WishlistAPI.WishlistProduct[] | undefined;
    pagination: ProductAPI.Pagination | undefined;
    isLoading: boolean;
  }>({
    items: [],
    products: [],
    pagination: {} as ProductAPI.Pagination,
    isLoading: true,
  });

  const fetchWishlist = useCallback(async () => {
    setWishlistState((prev) => ({ ...prev, isLoading: true }));
    try {
      const response: WishlistAPI.GetWishlistResponse = await fetchClient
        .endpoint(API_ROUTES.GET_WISHLIST)
        .get();

      const items = response.data?.items;
      const pagination = response.data?.pagination;
      const products = items?.map((item) => item.product);
      setWishlistItemIds(
        items?.length
          ? items.reduce((acc, item) => {
              acc[item.product.sku] = item.wishlistItemId;
              return acc;
            }, {} as Record<string, number>) // Ensure correct typing
          : {}
      );

      setWishlistState({
        items: items,
        products: products,
        pagination: pagination ?? ({} as ProductAPI.Pagination),
        isLoading: false,
      });
    } catch (error) {
      console.error("Failed to fetch wishlist:", error);
      setWishlistState((prev) => ({ ...prev, isLoading: false }));
    }
  }, []);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist, currentPage]);

  const handleViewChange = useCallback(
    (view: string) =>
      ProductListService.handleProductViewSelection(searchParams, view),
    [searchParams]
  );

  const { startItem, endItem, totalPages } = usePagination({
    currentPage,
    itemsPerPage: wishlistState?.pagination?.limit ?? 0,
    total: wishlistState?.pagination?.total ?? 0,
  });

  const handlePageChange = useCallback(
    (page: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("pageNumber", page.toString());
      router.push(`?${decodeURI(params.toString())}`);
    },
    [router, searchParams]
  );

  const handleCardClick = useCallback(
    (product: ProductAPI.Product) => {
      router.push(
        getProductDetailUrl(storeURL, product.customAttributes.urlKey)
      );
    },
    [router, storeURL]
  );

  const handleShopNowClick = useCallback(
    (product: ProductAPI.Product) => {
      handleCardClick(product);
    },
    [handleCardClick]
  );

  const updateWishlistState = useCallback(
    (wishlistItemId: number) => {
      const items = wishlistState.items?.filter(
        (item) => item.wishlistItemId !== wishlistItemId
      );
      const products = items?.map((item) => item.product);
      setWishlistState((prev) => ({
        ...prev,
        items: items,
        products: products,
      }));
    },
    [wishlistState.items]
  );

  const handleWishlistClick = useCallback(
    async (product: ProductAPI.Product): Promise<boolean> => {
      const action = removeItemFromWishlist({
        sku: product.sku,
        wishlistItemId: wishlistItemIds[product.sku],
      });

      return await action.then((response) => {
        if (response) {
          updateWishlistState(wishlistItemIds[product.sku]);
        }
        return response;
      });
    },
    [removeItemFromWishlist, wishlistItemIds, updateWishlistState]
  );

  return (
    <div className="border rounded-lg p-4 lg:p-7">
      <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex justify-between flex-wrap max-[767px]:relative">
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">
          {localization.customer.account.wishlist}
        </h3>
        {wishlistState.isLoading ? (
          <div className="flex flex-wrap gap-2 *:max-[767px]:w-full mt-2 md:mt-0 items-center md:w-1/2">
            <div className="bg-gray-300 animate-pulse h-9 rounded-md w-2/5"></div>
            <div className="bg-gray-300 animate-pulse h-9 rounded-md w-2/5"></div>
            <div className="bg-gray-300 animate-pulse h-9 rounded-md w-10"></div>
            <div className="bg-gray-300 animate-pulse h-9 rounded-md w-10"></div>
          </div>
        ) : (
          wishlistState?.items &&
          wishlistState?.items.length > 0 && (
            <div className="flex items-center justify-end">
              <div className="flex flex-wrap gap-2 *:max-[767px]:w-full mt-2 md:mt-0">
                <ShareWishlist
                  localization={{
                    shareWishlist: localization.customer.label.shareWishlist,
                    close: localization.customer.label.close,
                    share: localization.customer.label.share,
                  }}
                />
                <button
                  title={localization.customer.label.addAllToCart}
                  className="btn btn-primary uppercase bg-transparent !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08]"
                >
                  <i className="fa-solid fa-plus me-2"></i>
                  <span>{localization.customer.label.addAllToCart}</span>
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
          )
        )}
      </div>
      {wishlistState.isLoading ? (
        <ProductListSectionSkeleton
          view={currentView as View}
          displayPaginationSkeleton={false}
          displayListHeaderSkeleton={false}
        />
      ) : (
        <>
          {alert && (
            <Alert
              message={alert.message}
              type={alert.type}
              onClose={clearAlert}
            />
          )}
          {wishlistState?.items && wishlistState?.items.length > 0 ? (
            <ProductListView
              view={currentView}
              products={wishlistState?.products ?? []}
              productCardConfig={{
                defaultImagePath: DEFAULT_IMAGE_PATH,
                ImageComponent: Image,
                LinkComponent: Link,
                imageWidth: 200,
                imageHeight: 200,
                localization: {
                  isNew: localization.products.isNew,
                  isOnSale: localization.products.isOnSale,
                  addToWishlist: localization.products.addToWishlist,
                  removeFromWishlist: localization.products.removeFromWishlist,
                },
                ratingConfig: {
                  emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
                  fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
                  fractions: 0.1,
                  readonly: true,
                },
                productDetailURL: getProductDetailUrl(storeURL),
                shopNowButtonConfig: {
                  title: localization.products.shopNow,
                },
                product: {} as ProductAPI.Product,
                onCardClick: handleCardClick,
                onShopNowClick: handleShopNowClick,
                onWishlistClick: handleWishlistClick,
                cardTheme: "wishlist",
              }}
            />
          ) : (
            <EmptyWishlist />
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
        wishlistState.items &&
        wishlistState.items.length > 0 &&
        totalPages > 1 && (
          <div className="border-t mt-4 lg:mt-7 pt-3 lg:pt-5 flex justify-between flex-wrap max-[767px]:relative">
            <p className="text-lightgray leading-6 ps-3 ms-3 hidden lg:block">
              {localization.pagination.showing} {startItem}–{endItem}{" "}
              {localization.pagination.of} {wishlistState?.pagination?.total}{" "}
              {localization.pagination.results}
            </p>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              localization={{
                prevLabel: localization.pagination.prevLabel,
                nextLabel: localization.pagination.nextLabel,
              }}
            />
          </div>
        )
      )}
    </div>
  );
};

export default MyAccountWishlist;
