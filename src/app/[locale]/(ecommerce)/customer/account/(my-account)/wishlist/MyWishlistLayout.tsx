"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useLocalization } from "@/contexts/LocalizationContext";
import { View } from "@/types/productList.types";
import ProductListService from "@/services/ProductListService";
import { ProductAPI, WishlistAPI } from "headless-api-wrapper-types";
import {
  Alert,
  AlertContainer,
  AlertProps,
  AlertType,
} from "headless-ui-components/Utilities/Alert";
import {
  ProductListView,
  ProductListViewSelection,
} from "headless-ui-components/ProductList";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useEffect, useState } from "react";
import ProductListSectionSkeleton from "@/components/ProductList/Skeleton/ProductListSectionSkeleton";
import { useWishlist } from "@/hooks/useWishlist";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import {
  ShareWishlistForm,
  ShareWishlistFormData,
} from "headless-ui-components/Account";
import Cookies from "js-cookie";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { Button } from "headless-ui-components/Utilities/Button";
import { useSetting } from "@/contexts/SettingContext";
import { useSEODetails } from "@/hooks/useSEODetails";
import {
  isMobile,
  generateProductLink as generateProductLinkHelper,
} from "@/utils/helpers";
import { useProductCard } from "@/hooks/useProductCard";
import { useCart } from "@/hooks/useCart";
import EmptyWishlist from "@/components/MyAccount/EmptyWishlist";
import { useWishlistItems } from "@/contexts/WishlistContext";

const MyWishlistLayout = ({
  processWishlistAlert,
  processWishlistClearAlert,
}: {
  processWishlistAlert: AlertProps | null;
  processWishlistClearAlert: () => void;
}) => {
  const router = useRouter();
  const { wishlistCount } = useWishlistItems();
  const { shareWishlistSettings } = useSetting();
  const { localization, storeURL } = useLocalization();
  const { setSEODetails } = useSEODetails();
  const searchParams = useSearchParams();
  const {
    alert,
    clearAlert,
    showAlert,
    removeItemFromWishlist,
    shareWishlistItems,
    addAllItemsToCart,
    addToCartErrors,
    clearCartError,
    clearAllCartErrors,
    isAddingAllItemsToCart,
  } = useWishlist();
  const [isShareWishlistOpen, setIsShareWishlistOpen] = useState(false);
  const { customerInfo } = useCustomerInfo();
  const [wishlistId, setWishlistId] = useState<number>(0);
  const currentView = useMemo(
    () => (isMobile() ? "list" : searchParams.get("view") ?? "grid"),
    [searchParams]
  );
  const { getDefaultConfig } = useProductCard("wishlist");

  const { artistMarketPlaceSettings } = useSetting();
  const isArtistMarketplaceEnabled =
    artistMarketPlaceSettings.isArtistMarketplaceEnable;

  const [wishlistState, setWishlistState] = useState<{
    items: WishlistAPI.WishlistItem[] | undefined;
    isLoading: boolean;
  }>({
    items: [],
    isLoading: true,
  });

  setSEODetails({
    metaTitle: localization.customer.account.wishlist,
    metaDescription: localization.customer.account.wishlist,
    metaKeywords: localization.customer.account.wishlist,
  });

  const handleAlertFromQuery = useCallback(() => {
    const alertType = searchParams.get("alert_type");
    const alertMessage = searchParams.get("alert_message");

    // Remove query parameters from the URL after processing
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.delete("alert_type");
    newSearchParams.delete("alert_message");

    if (alertType && alertMessage) {
      showAlert(decodeURIComponent(alertMessage), alertType as AlertType);
      router.replace(`?${newSearchParams.toString()}`);
    }
  }, [searchParams, showAlert, router]);

  useEffect(() => {}, [handleAlertFromQuery]);

  const fetchWishlist = useCallback(async () => {
    setWishlistState((prev) => ({ ...prev, isLoading: true }));
    try {
      const response: WishlistAPI.GetWishlistResponse = await fetchClient
        .endpoint(API_ROUTES.GET_WISHLIST)
        .get();

      setWishlistId(Number(response.data?.wishlistId) || 0);

      setWishlistState({
        items: response.data?.items?.map((item) => ({
          ...item,
          isWishlist: true,
        })),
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
    };

    fetchData();
    handleAlertFromQuery();
  }, [fetchWishlist, handleAlertFromQuery, wishlistCount]);

  const handleViewChange = useCallback(
    (view: string) =>
      ProductListService.handleProductViewSelection(searchParams, view),
    [searchParams]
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

  const handleAddAllToCart = () => {
    const wishlistItemIds = wishlistState.items?.map(
      (item) => item.wishlistItemId
    );
    if (wishlistItemIds) {
      addAllItemsToCart({
        wishlistId,
        wishlistItemId: wishlistItemIds,
      }).then((response) => {
        if (response && typeof response === "object" && "data" in response) {
          setWishlistState({
            items: (
              response.data as WishlistAPI.GetWishlistResponse["data"]
            )?.items?.map((item) => ({
              ...item,
              isWishlist: true,
            })),
            isLoading: false,
          });
        }
      });
    }
  };

  const {
    addToCartFromCard,
    alert: cartAlert,
    clearAlert: clearCartAlert,
  } = useCart();
  const handleShopNowClick = useCallback(
    async (product: ProductAPI.Product): Promise<boolean> => {
      const cartResult = await addToCartFromCard(
        {
          items: [
            {
              sku: product.sku,
              qty: product.qty ?? 1,
              productId: product.productId?.toString() ?? "",
              attributes:
                "configurableOptions" in product
                  ? (
                      product.configurableOptions as WishlistAPI.WishlistItem["configurableOptions"]
                    )?.map((item) => ({
                      optionId: item.optionId,
                      optionValue: item.optionValue,
                    }))
                  : [],
            },
          ],
          options:
            product.customOptions?.map((item) => ({
              optionId: item.optionId,
              optionValue: item.optionValue,
              ...(item.fileContent ? { fileContent: item.fileContent } : {}),
              ...(item.type ? { type: item.type } : {}),
            })) ?? [],
        },
        product.customAttributes.urlKey ?? ""
      );
      if (cartResult) {
        return await handleWishlistClick(product);
      }
      return false;
    },
    [addToCartFromCard, handleWishlistClick]
  );

  const generateProductLink = (urlKey: string) => {
    return generateProductLinkHelper(urlKey, storeURL);
  };

  return (
    <div className="border rounded-lg p-4 lg:p-7">
      <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex items-center justify-between flex-wrap md:flex-nowrap max-[767px]:relative">
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium w-full md:w-2/5 md:truncate md:pe-4">
          {localization.customer.account.wishlist}
        </h3>
        {wishlistState?.items && wishlistState?.items.length > 0 && (
          <div className="flex items-center justify-end md:w-3/5">
            <div className="flex flex-wrap md:flex-nowrap gap-2 *:max-[767px]:w-full mt-2 md:mt-0 md:overflow-hidden">
              <Dialog.Root
                open={isShareWishlistOpen}
                onOpenChange={setIsShareWishlistOpen}
              >
                <Dialog.Trigger
                  className="btn btn-primary uppercase bg-transparent !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08] md:overflow-hidden md:whitespace-nowrap md:text-ellipsis md:flex md:items-center"
                  title={localization.customer.label.shareWishlist}
                >
                  <i className="fa-solid fa-share-nodes me-2"></i>
                  <span className="md:overflow-hidden md:text-ellipsis">
                    {localization.customer.label.shareWishlist}
                  </span>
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
                className="btn btn-primary uppercase bg-transparent min-w-52 !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08] md:overflow-hidden md:whitespace-nowrap md:text-ellipsis md:flex md:items-center"
                onClick={handleAddAllToCart}
                loading={isAddingAllItemsToCart}
                disabled={isAddingAllItemsToCart}
                spinnerTextColorClassName="*:!text-primary mx-auto"
              >
                <i
                  className={`fa-solid fa-plus me-2 ${
                    isAddingAllItemsToCart ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`md:overflow-hidden md:text-ellipsis ${
                    isAddingAllItemsToCart ? "opacity-0" : ""
                  }`}
                >
                  {localization.customer.label.addAllToCart}
                </span>
              </Button>
            </div>
            {!isMobile() && (
              <ProductListViewSelection
                containerClassName="ms-3 ps-3 md:border-l max-[767px]:absolute max-[767px]:top-0 max-[767px]:right-0"
                view={currentView}
                onViewChange={handleViewChange}
                localization={{
                  gridView: localization.products.gridView,
                  listView: localization.products.listView,
                }}
              />
            )}
          </div>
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
          {processWishlistAlert && (
            <Alert
              message={processWishlistAlert.message}
              type={processWishlistAlert.type}
              onClose={processWishlistClearAlert}
            />
          )}
          {alert && !isShareWishlistOpen && (
            <Alert
              message={alert.message}
              type={alert.type}
              onClose={clearAlert}
            />
          )}
          <AlertContainer
            alerts={addToCartErrors}
            clearAllAlerts={clearAllCartErrors}
            onCloseAlert={clearCartError}
          />
          {cartAlert && (
            <Alert
              message={cartAlert.message}
              type={cartAlert.type}
              onClose={clearCartAlert}
            />
          )}
          {wishlistState?.items && wishlistState?.items.length > 0 ? (
            <ProductListView
              view={currentView}
              products={wishlistState?.items ?? []}
              productCardConfig={{
                ImageComponent: Image,
                LinkComponent: Link,
                ...getDefaultConfig({} as ProductAPI.Product),
                onWishlistClick: handleWishlistClick,
                onShopNowClick: handleShopNowClick,
                isArtistMarketPlaceEnabled: isArtistMarketplaceEnabled,
                showArtistName: isArtistMarketplaceEnabled,
                cardTheme: "wishlist",
              }}
              generateProductLink={generateProductLink}
              storeURL={storeURL}
              ImageComponent={Image}
            />
          ) : (
            <EmptyWishlist />
          )}
        </>
      )}
    </div>
  );
};

export default MyWishlistLayout;
