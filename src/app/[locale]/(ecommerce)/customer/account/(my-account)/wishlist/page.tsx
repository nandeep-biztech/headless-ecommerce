"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { DEFAULT_IMAGE_PATH } from "@/constants/imagePaths";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { View } from "@/types/productList.types";
import ProductListService from "@/services/ProductListService";
import { getProductDetailUrl } from "@/utils/category";
import {
  ProductAPI,
  SettingsAPI,
  WishlistAPI,
} from "headless-api-wrapper-types";
import { Alert } from "headless-ui-components/Utilities/Alert";
import {
  ProductListView,
  ProductListViewSelection,
} from "headless-ui-components/ProductList";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useContext, useMemo, useEffect, useState } from "react";
import ProductListSectionSkeleton from "@/components/ProductList/Skeleton/ProductListSectionSkeleton";
import EmptyWishlist from "./EmptyWishlist";
import { useWishlist } from "@/hooks/useWishlist";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import {
  ShareWishlistForm,
  ShareWishlistFormData,
} from "headless-ui-components/Account";
import { getShareWishlistSettings } from "@/actions/settings";
import { shareWishlistConfig } from "@/utils/validation";
import Cookies from "js-cookie";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { Button } from "headless-ui-components/Utilities/Button";

const MyAccountWishlist = () => {
  const router = useRouter();
  const { localization, storeURL } = useContext(LocalizationContext);
  const searchParams = useSearchParams();
  const { alert, clearAlert, removeItemFromWishlist, shareWishlistItems } =
    useWishlist();
  const [shareWishlistSettings, setShareWishlistSettings] =
    useState<SettingsAPI.ShareWishlistSettings>(shareWishlistConfig);
  const [isShareWishlistOpen, setIsShareWishlistOpen] = useState(false);
  const { customerInfo } = useCustomerInfo();

  const currentView = useMemo(
    () => searchParams.get("view") ?? "grid",
    [searchParams]
  );

  const [wishlistState, setWishlistState] = useState<{
    items: WishlistAPI.WishlistItem[] | undefined;
    isLoading: boolean;
  }>({
    items: [],
    isLoading: true,
  });

  const fetchWishlist = useCallback(async () => {
    setWishlistState((prev) => ({ ...prev, isLoading: true }));
    try {
      const response: WishlistAPI.GetWishlistResponse = await fetchClient
        .endpoint(API_ROUTES.GET_WISHLIST)
        .get();

      setWishlistState({
        items: response.data?.items,
        isLoading: false,
      });
    } catch (error) {
      console.error("Failed to fetch wishlist:", error);
      setWishlistState((prev) => ({ ...prev, isLoading: false }));
    }
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      await fetchWishlist();
      try {
        const config = await getShareWishlistSettings();
        setShareWishlistSettings(config);
      } catch (error) {
        console.error("Failed to fetch wishlist settings:", error);
      }
    };

    fetchData();
  }, [fetchWishlist]);

  const handleViewChange = useCallback(
    (view: string) =>
      ProductListService.handleProductViewSelection(searchParams, view),
    [searchParams]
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

  const updateWishlistState = (wishlistItemId: number) => {
    setWishlistState((prev) => ({
      ...prev,
      items: prev.items?.filter(
        (item) => item.wishlistItemId !== wishlistItemId
      ),
    }));
  };

  const handleWishlistClick = useCallback(
    async (
      product: WishlistAPI.WishlistItem | ProductAPI.Product
    ): Promise<boolean> => {
      if ("wishlistItemId" in product) {
        const action = removeItemFromWishlist({
          sku: product.sku,
          wishlistItemId: product.wishlistItemId,
        });

        return await action.then((response) => {
          if (response) {
            updateWishlistState(product.wishlistItemId);
          }
          return response;
        });
      }

      return false;
    },
    [removeItemFromWishlist]
  );

  const handleShareWishlist = async (data: ShareWishlistFormData) => {
    await shareWishlistItems({
      emails: data.emails,
      message: data.message ?? "",
      frontendUrl: `${storeURL}/`,
      customerId: customerInfo?.id ?? 0,
      currencyCode: Cookies.get("CURRENT_CURRENCY") ?? "",
    }).then((response) => {
      if (response) setIsShareWishlistOpen(false);
    });
  };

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
                <Dialog.Root
                  open={isShareWishlistOpen}
                  onOpenChange={setIsShareWishlistOpen}
                >
                  <Dialog.Trigger
                    className="btn btn-primary uppercase bg-transparent !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08]"
                    title={localization.customer.label.shareWishlist}
                  >
                    <i className="fa-solid fa-share-nodes me-2"></i>
                    <span>{localization.customer.label.shareWishlist}</span>
                  </Dialog.Trigger>

                  <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 bg-black/50 z-[999]" />
                    <Dialog.Content className="fixed z-[999] top-1/2 left-1/2 w-[90%] max-w-2xl -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-md focus:outline-none">
                      <div className="flex justify-between items-center border-b px-5 py-4">
                        <Dialog.Title className="text-lg xl:text-2xl font-semibold text-gray-800">
                          {localization.customer.label.shareWishlist}
                        </Dialog.Title>
                        <Dialog.Close asChild>
                          <button
                            aria-label={localization.customer.label.close}
                            className="lightgray focus:outline-none"
                            onClick={clearAlert}
                          >
                            <i className="text-lightgray fa-solid fa-xmark"></i>
                          </button>
                        </Dialog.Close>
                      </div>
                      <ShareWishlistForm
                        config={shareWishlistSettings}
                        formLabelLocalization={{
                          emailsLabel: localization.customer.label.emails,
                          messageLabel: localization.customer.label.message,
                          shareButtonLabel: localization.customer.label.share,
                          closeButtonLabel: localization.customer.label.close,
                        }}
                        errorsLocalization={{
                          emailRequired:
                            localization.messages.wishlist.emailRequired,
                          emailInvalid:
                            localization.messages.wishlist.emailInvalid,
                          emailLimitExceeded:
                            localization.messages.wishlist.emailLimitExceeded,
                          textLimitExceeded:
                            localization.messages.wishlist.textLimitExceeded,
                        }}
                        onSubmit={handleShareWishlist}
                        onClose={() => {
                          setIsShareWishlistOpen(false);
                          clearAlert();
                        }}
                        alert={alert}
                        clearAlert={clearAlert}
                      />
                    </Dialog.Content>
                  </Dialog.Portal>
                </Dialog.Root>
                <Button
                  title={localization.customer.label.addAllToCart}
                  className="btn btn-primary uppercase bg-transparent !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08]"
                >
                  <i className="fa-solid fa-plus me-2"></i>
                  <span>{localization.customer.label.addAllToCart}</span>
                </Button>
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
          {alert && !isShareWishlistOpen && (
            <Alert
              message={alert.message}
              type={alert.type}
              onClose={clearAlert}
            />
          )}
          {wishlistState?.items && wishlistState?.items.length > 0 ? (
            <ProductListView
              view={currentView}
              products={wishlistState?.items ?? []}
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
    </div>
  );
};

export default MyAccountWishlist;
