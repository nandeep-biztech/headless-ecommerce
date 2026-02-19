"use client";

import CartPageSkeleton from "@/components/CartPageSkeleton";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { ROUTES } from "@/constants/route";
import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useCart } from "@/hooks/useCart";
import { CustomerCart } from "headless-ui-components/Cart";
import { TaxOptions } from "headless-ui-components/Utilities";
import {
  Alert,
  AlertContainer,
  useMultipleAlerts,
} from "headless-ui-components/Utilities/Alert";
import { Button } from "headless-ui-components/Utilities/Button";
import ProductBlock from "@/components/ProductBlock";
import { CartAPI } from "headless-api-wrapper-types";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "nextjs-toploader/app";
import React, { useCallback, useEffect, useRef, useState } from "react";
import CustomerCartSummary from "./CustomerCartSummary";
import EmptyCart from "./EmptyCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useAuthenticate } from "@/hooks/useAuthenticate";
import { useSetting } from "@/contexts/SettingContext";
import { useGTMEvents } from "@/hooks/useGTMEvents";
import DisableGuestCheckoutPopup from "./DisableGuestCheckoutPopup";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import NameNumberVDPDialog from "./NameNumberVDPDialog";
import { Breadcrumb } from "headless-ui-components/Utilities/Breadcrumb";

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const CustomerCartView = () => {
  const router = useRouter();
  const isCartTotalInitializedRef = useRef(false);
  const {
    moveItemToWishlist,
    alert: wishlistAlert,
    clearAlert: clearWishlistAlert,
    itemsMovingToWishlist,
  } = useWishlist();
  const {
    showAlerts: setReOrderErrors,
    alerts: reOrderErrors,
    clearAlert: clearReOrderError,
    clearAllAlerts: clearAllReOrderErrors,
  } = useMultipleAlerts();
  const { storeURL, localization } = useLocalization();
  const { cartDetails, isLoading, refetchCartDetails, isCartInitialized } =
    useCartDetails();
  const {
    handleQuantityChange,
    updateQuantity,
    clearCustomerCart,
    isQuantityUpdating,
    isClearCartLoading,
    itemQuantities,
    removeItemFromCart,
    handleCoupon,
    isItemRemoving,
    itemsBeingUpdated,
    alert: cartAlert,
    clearAlert: clearCartAlert,
    validateCartQuantity,
  } = useCart();
  const { cartTaxSettings, guestCheckoutSettings } = useSetting();
  const { isLoggedIn } = useCustomerInfo();
  const { trackViewCartEvent } = useGTMEvents();
  const [isDisableGuestCheckoutOpen, setIsDisableGuestCheckoutOpen] =
    useState(false);
  const {
    handleAlertFromQuery,
    alert: queryAlert,
    clearAlert: clearQueryAlert,
  } = useAuthenticate();
  const [nameNumberVDPDialog, setNameNumberVDPDialog] = useState<{
    isOpen: boolean;
    url: string;
    title: string;
    itemId: number;
  }>({
    isOpen: false,
    url: "",
    title: "",
    itemId: 0,
  });
  const breadcrumbItems = [
    { label: localization.general.home, href: `${storeURL}` },
    {
      label: localization.cart.cart,
      href: `${storeURL}${ROUTES.CART}`,
    },
  ];

  const handleContinueShopping = () => {
    router.push(`${storeURL}${ROUTES.HOME}`);
  };

  const cartViewedRef = useRef(false);

  const handleCartAlert = async () => {
    const alertMessages = localStorage.getItem("reOrderMessage");

    if (alertMessages != null) {
      await refetchCartDetails();
      const reOrderMessage = JSON.parse(alertMessages);
      const messages = reOrderMessage.map(
        (msg: { message: string }) => msg.message
      );
      setReOrderErrors(messages, "error");
      localStorage.removeItem("reOrderMessage");
    }
  };

  useEffect(() => {
    handleCartAlert();
  }, []);

  // Track view cart event
  useEffect(() => {
    if (!cartViewedRef.current && !isLoading && cartDetails.items.length > 0) {
      trackViewCartEvent(cartDetails.items);
      cartViewedRef.current = true;
    }
  }, [isLoading, cartDetails.items, trackViewCartEvent]);

  const handleCartItemAction = async (
    item: CartAPI.Item,
    actionType: string
  ) => {
    switch (actionType) {
      case "delete":
        await removeItemFromCart(item);
        break;
      case "moveToWishlist":
        moveItemToWishlist(item);
        break;
      default:
        console.warn("Unknown action type:", actionType);
    }
  };

  const generateEditCartLink = (item: CartAPI.Item) => {
    let editLink = `${storeURL}/${item.urlKey}?cart_item_id=${item.itemId}`;
    if (item?.designUrl != "" && !item.isFormBased) {
      editLink = item.designUrl || editLink;
    }
    return editLink;
  };

  const handleNameNumberVDPClick = (item: CartAPI.Item) => {
    if (item.nameNumberVdpPopuDataPageUrl) {
      setNameNumberVDPDialog({
        isOpen: true,
        url: item.nameNumberVdpPopuDataPageUrl,
        title: item.nameNumberVdpPopupTitle ?? "",
        itemId: item.itemId,
      });
    }
  };

  const handleCloseNameNumberVDPDialog = () => {
    setNameNumberVDPDialog({
      isOpen: false,
      url: "",
      title: "",
      itemId: 0,
    });
  };

  const hasItems = cartDetails?.items?.length > 0;

  const mergedAlert = wishlistAlert || cartAlert || queryAlert;
  const mergedClearAlert = wishlistAlert
    ? clearWishlistAlert
    : cartAlert
    ? clearCartAlert
    : clearQueryAlert;

  useEffect(() => {
    handleAlertFromQuery();
  }, [handleAlertFromQuery]);

  const handleRefetchCartDetails = useCallback(async () => {
    await refetchCartDetails();
  }, [refetchCartDetails]);

  useEffect(() => {
    if (isCartTotalInitializedRef.current) {
      handleRefetchCartDetails();
    }
  }, [cartDetails.orderSummary?.subtotalInclTax]);

  useEffect(() => {
    if (
      !isCartTotalInitializedRef.current &&
      isCartInitialized &&
      cartDetails.orderSummary?.subtotalInclTax
    ) {
      isCartTotalInitializedRef.current = true;
    }
  }, [isCartInitialized, cartDetails.orderSummary?.subtotalInclTax]);

  const handleProceedToCheckout = () => {
    if (!isLoggedIn) {
      if (guestCheckoutSettings.enabled) {
        router.push(`${storeURL}${ROUTES.CHECKOUT}`);
      } else {
        setIsDisableGuestCheckoutOpen(true);
      }
    } else {
      router.push(`${storeURL}${ROUTES.CHECKOUT}`);
    }
  };

  return (
    <>
      <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      <section className="mb-10">
        <div className="container">
          <AlertContainer
            alerts={reOrderErrors}
            clearAllAlerts={clearAllReOrderErrors}
            onCloseAlert={clearReOrderError}
          />
          {mergedAlert && (
            <Alert
              message={mergedAlert.message}
              type={mergedAlert.type}
              onClose={mergedClearAlert}
              LinkComponent={Link}
              link={mergedAlert.link}
              linkText={mergedAlert.linkText}
              afterLinkMessage={mergedAlert.afterLinkMessage}
            />
          )}
          <h1 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium pb-10 text-center">
            {localization.cart.shoppingCart}
          </h1>
          {isLoading && <CartPageSkeleton />}
          {!isLoading && !hasItems && (
            <EmptyCart
              handleContinueShopping={handleContinueShopping}
              emptyMessage={localization.cart.emptyCart}
            />
          )}
          {!isLoading && hasItems && (
            <div className="flex flex-wrap">
              <div className="flex-1">
                <CustomerCart
                  cartDetails={cartDetails}
                  defaultImage={DEFAULT_IMAGE_PATH}
                  ImageComponent={Image}
                  LinkComponent={Link}
                  localization={{
                    productHeader: localization.cart.item,
                    priceHeader: localization.cart.price,
                    quantityHeader: localization.cart.quantity,
                    subtotalHeader: localization.cart.subtotal,
                    edit: localization.cart.edit,
                    delete: localization.cart.delete,
                    moveToWishlist: localization.cart.moveToWishlist,
                    movingToWishlist: localization.cart.movingToWishlist,
                    exclTaxPriceTitle: localization.cart.exclTaxPriceTitle,
                    quantityRequired: localization.errors.general.required,
                    minQuantity: localization.errors.general.minNumber.replace(
                      "{min}",
                      "0"
                    ),
                    viewPrintingLocationData:
                      localization.cart.viewPrintingLocationData,
                    close: localization.customer.label.close,
                    location: localization.products.printLocation,
                    printingMethod: localization.products.printingMethod,
                  }}
                  handleQuantityChange={handleQuantityChange}
                  handleCartItemAction={handleCartItemAction}
                  itemsBeingUpdated={itemsBeingUpdated}
                  isItemRemoving={isItemRemoving}
                  itemsMovingToWishlist={itemsMovingToWishlist}
                  storeURL={storeURL}
                  displayPrice={
                    cartTaxSettings?.price || TaxOptions.EXCLUDING_TAX
                  }
                  generateEditCartLink={generateEditCartLink}
                  validateCartQuantity={validateCartQuantity}
                  onNameNumberVDPClick={handleNameNumberVDPClick}
                />
                <div className="flex flex-wrap justify-between mt-5 max-[767px]:gap-y-2 xl:gap-y-2 2xl:gap-y-0">
                  <div className="max-[767px]:w-full">
                    <button
                      title={localization.general.continueShopping}
                      className="btn btn-primary uppercase bg-transparent w-full md:w-auto !px-6 border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
                      onClick={handleContinueShopping}
                    >
                      <i className="fa fa-chevron-left mr-2 text-sm"></i>
                      <span>{localization.general.continueShopping}</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-x-3 w-full md:w-auto max-[767px]:gap-y-2">
                    <Button
                      title={localization.cart.clearShoppingCart}
                      className="flex justify-center items-center w-full md:w-auto !px-6 text-nowrap btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900 md:min-w-48"
                      onClick={clearCustomerCart}
                      spinnerTextColorClassName="*:!text-slate-900"
                      loading={isClearCartLoading}
                      disabled={isClearCartLoading || isQuantityUpdating}
                    >
                      <span
                        className={`${isClearCartLoading ? "opacity-0" : ""}`}
                      >
                        {localization.cart.clearShoppingCart}
                      </span>
                    </Button>

                    <Button
                      title={localization.cart.updateShoppingCart}
                      className="flex justify-center items-center w-full md:w-auto !px-6 text-nowrap btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900 md:min-w-48"
                      onClick={updateQuantity}
                      spinnerTextColorClassName="*:!text-slate-900"
                      loading={isQuantityUpdating}
                      disabled={
                        isClearCartLoading ||
                        isQuantityUpdating ||
                        itemQuantities === null
                      }
                    >
                      <i
                        className={`fa fa-refresh mr-2 text-sm ${
                          isQuantityUpdating ? "opacity-0" : ""
                        }`}
                      ></i>
                      <span
                        className={`${isQuantityUpdating ? "opacity-0" : ""}`}
                      >
                        {localization.cart.updateShoppingCart}
                      </span>
                    </Button>
                  </div>
                </div>
              </div>
              <CustomerCartSummary
                handleCoupon={handleCoupon}
                handleProceedToCheckout={handleProceedToCheckout}
              />
              <DisableGuestCheckoutPopup
                isDisableGuestCheckoutOpen={isDisableGuestCheckoutOpen}
                setIsDisableGuestCheckoutOpen={setIsDisableGuestCheckoutOpen}
              />
            </div>
          )}
        </div>
      </section>
      {nameNumberVDPDialog.isOpen && (
        <NameNumberVDPDialog
          isOpen={nameNumberVDPDialog.isOpen}
          onClose={handleCloseNameNumberVDPDialog}
          url={nameNumberVDPDialog.url}
          title={nameNumberVDPDialog.title}
          itemId={nameNumberVDPDialog.itemId}
          closeLabel={localization.customer.label.close}
        />
      )}
      {!isLoading && cartDetails.cartCount > 0 && (
        <ProductBlock
          productType="crossSell"
          blockTitle={localization.products.crossSellProducts}
          headerPositionClassName="text-left"
        />
      )}
    </>
  );
};

export default CustomerCartView;
