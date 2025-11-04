"use client";

import { DEFAULT_IMAGE_PATH } from "@/constants";
import { ROUTES } from "@/constants/route";
import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useCart } from "@/hooks/useCart";
import { CartAPI } from "headless-api-wrapper-types";
import { CartSummaryPrice, MiniCartItems } from "headless-ui-components/Cart";
import { Alert } from "headless-ui-components/Utilities/Alert";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "nextjs-toploader/app";
import { useEffect, useRef, useState } from "react";
import EmptyCart from "./EmptyCart";
import MinicartSkeleton from "./MiniCartSkeleton";
import { TaxOptions } from "headless-ui-components/Utilities";
import { useSetting } from "@/contexts/SettingContext";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import DisableGuestCheckoutPopup from "./DisableGuestCheckoutPopup";

interface MiniCartProps {
  isOpen: boolean;
  onClose: () => void;
}

const MiniCart = ({ isOpen, onClose }: MiniCartProps) => {
  const { storeURL, localization } = useLocalization();
  const router = useRouter();
  const {
    cartDetails,
    isLoading,
    refetchCartTotal,
    hasCartError,
    isProceedToCheckout,
  } = useCartDetails();
  const {
    handleQuantityChange,
    updateQuantity,
    itemQuantities,
    isQuantityUpdating,
    hasItemUpdateError,
    alert,
    clearAlert,
    removeItemFromCart,
    isItemRemoving,
    itemsBeingUpdated,
    validateCartQuantity,
  } = useCart();
  const [isDisableGuestCheckoutOpen, setIsDisableGuestCheckoutOpen] =
    useState(false);
  const { cartTaxSettings, guestCheckoutSettings } = useSetting();
  const { isLoggedIn } = useCustomerInfo();
  const debouncedHandleQuantityChangeRef = useRef<{
    (item: CartAPI.Item, quantity: number): void;
    cancel(): void;
  } | null>(null); // Ref for the debounced function

  const handleViewCart = () => {
    refetchCartTotal();
    router.push(`${storeURL}${ROUTES.CART}`);
    onClose();
  };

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
    onClose();
  };

  const handleRemoveItem = async (item: CartAPI.Item) => {
    await removeItemFromCart(item);
  };

  const debouncedHandleQuantityChange = async (
    item: CartAPI.Item,
    quantity: number
  ) => {
    // Initialize debounced function if not already created
    if (!debouncedHandleQuantityChangeRef.current) {
      const _ = (await import("lodash")).default;
      debouncedHandleQuantityChangeRef.current = _.debounce(
        handleQuantityChange,
        800
      );
    }

    debouncedHandleQuantityChangeRef.current(item, quantity);
  };

  useEffect(() => {
    if (itemQuantities !== null) {
      (async () => {
        await updateQuantity();
      })();
    }
  }, [itemQuantities, updateQuantity]);

  useEffect(() => {
    return () => {
      // Cancel any pending debounced calls
      if (debouncedHandleQuantityChangeRef.current) {
        debouncedHandleQuantityChangeRef.current.cancel();
      }
    };
  }, []);

  const hasItems = cartDetails?.items?.length > 0;

  return (
    <div className="fixed z-[999]">
      <div
        className={`drawer-content w-full max-w-[475px] overflow-y-auto flex flex-col h-full fixed transform top-0 right-0 bottom-0 bg-white z-[999] transition-all duration-300 ease-in ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between bg-lightbg px-5 py-4 md:py-6 border-b">
          <p className="font-medium lg:text-2xl 3xl:text-3xl">
            {localization.cart.shoppingCart}
          </p>
          <button
            title={localization.customer.label.close}
            onClick={onClose}
            className="bg-transparent rounded-md w-7 h-7 flex items-center justify-center transition-all duration-300 ease-in hover:bg-lightgray/15"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        {!isLoading && !hasItems && (
          <EmptyCart emptyMessage={localization.cart.emptyCart} />
        )}
        {isLoading && !hasItems && <MinicartSkeleton />}
        {hasItems && (
          <>
            <div
              className={`flex-grow h-full overflow-y-auto p-5 scrollbar ${
                isProceedToCheckout ? "pointer-events-none" : ""
              }`}
            >
              {alert && (
                <Alert
                  message={alert.message}
                  type={alert.type}
                  onClose={clearAlert}
                />
              )}

              {isOpen && (
                <MiniCartItems
                  cartDetails={cartDetails}
                  defaultImage={DEFAULT_IMAGE_PATH}
                  ImageComponent={Image}
                  LinkComponent={Link}
                  handleQuantityChange={debouncedHandleQuantityChange}
                  isQuantityUpdating={isQuantityUpdating}
                  itemsBeingUpdated={itemsBeingUpdated}
                  handleRemoveItem={handleRemoveItem}
                  isItemRemoving={isItemRemoving}
                  localization={{
                    delete: localization.cart.delete,
                    add: localization.general.add,
                    subtract: localization.general.subtract,
                    exclTaxPriceTitle: localization.cart.exclTaxPriceTitle,
                    quantityRequired: localization.errors.general.required,
                    minQuantity: localization.errors.general.minNumber.replace(
                      "{min}",
                      "0"
                    ),
                  }}
                  storeURL={storeURL}
                  onClose={onClose}
                  displayPrice={
                    cartTaxSettings?.price || TaxOptions.EXCLUDING_TAX
                  }
                  hasItemUpdateError={hasItemUpdateError}
                  validateCartQuantity={validateCartQuantity}
                />
              )}
            </div>
            <div
              className={`p-5 border-t ${
                isProceedToCheckout ? "pointer-events-none" : ""
              }`}
            >
              <CartSummaryPrice
                price={cartDetails.subtotal}
                inclTaxPrice={cartDetails.subtotalInclTax}
                displayPrice={
                  cartTaxSettings?.subtotal || TaxOptions.EXCLUDING_TAX
                }
                localization={{
                  priceTitle: localization.cart.orderTotal,
                  exclTaxPriceTitle:
                    localization.cart.orderTotalExclTaxPriceTitle,
                  inclTaxPriceTitle:
                    localization.cart.orderTotalInclTaxPriceTitle,
                }}
              />
              <button
                title={localization.cart.viewCart}
                className="w-full my-3 md:my-5 btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
                onClick={handleViewCart}
              >
                <span>{localization.cart.viewCart}</span>
              </button>
              {!hasCartError && (
                <button
                  title={localization.cart.checkout}
                  className="btn btn-primary w-full uppercase"
                  onClick={handleProceedToCheckout}
                >
                  <span>{localization.cart.checkout}</span>
                </button>
              )}
            </div>
          </>
        )}
      </div>
      {isOpen && (
        <div
          className={`fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out ${
            isOpen ? "opacity-60" : "opacity-0"
          }`}
          onClick={onClose}
        ></div>
      )}
      {isDisableGuestCheckoutOpen && (
        <DisableGuestCheckoutPopup
          isDisableGuestCheckoutOpen={isDisableGuestCheckoutOpen}
          setIsDisableGuestCheckoutOpen={setIsDisableGuestCheckoutOpen}
        />
      )}
    </div>
  );
};

export default MiniCart;
