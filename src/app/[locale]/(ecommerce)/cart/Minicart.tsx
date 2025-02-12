"use client";

import { ROUTES } from "@/constants/route";
import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { MiniCartItems } from "headless-ui-components/Cart";
import debounce from "lodash/debounce";
import { Alert } from "headless-ui-components/Utilities/Alert";
import EmptyCart from "./EmptyCart";
import { CartAPI } from "headless-api-wrapper-types";

interface MiniCartProps {
  isOpen: boolean;
  onClose: () => void;
}

const MiniCart = ({ isOpen, onClose }: MiniCartProps) => {
  const [itemsBeingUpdated, setItemsBeingUpdated] = useState<number[]>([]);
  const { storeURL, localization } = useLocalization();
  const router = useRouter();
  const { cartDetails, isLoading } = useCartDetails();
  const {
    handleQuantityChange,
    updateQuantity,
    itemQuantities,
    isQuantityUpdating,
    alert,
    clearAlert,
    removeItemFromCart,
    isItemRemoving,
  } = useCart();

  const handleViewCart = () => {
    router.push(`${storeURL}${ROUTES.CART}`);
    onClose();
  };

  const handleRemoveItem = async (item: CartAPI.Item) => {
    setItemsBeingUpdated((prev) => [...prev, item.itemId]);
    await removeItemFromCart(item.itemId);
    setItemsBeingUpdated([]);
  };

  const debouncedHandleQuantityChange = useCallback(
    debounce(handleQuantityChange, 500),
    []
  );

  useEffect(() => {
    if (itemQuantities !== null) {
      setItemsBeingUpdated(itemQuantities.cartItem.map((item) => item.itemId));
      (async () => {
        await updateQuantity();
        setItemsBeingUpdated([]);
      })();
    }
  }, [itemQuantities, updateQuantity]);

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
        {!isLoading && !hasItems && <EmptyCart />}
        {hasItems && (
          <>
            <div className="flex-grow h-full overflow-y-auto p-5 scrollbar">
              {alert && (
                <Alert
                  message={alert.message}
                  type={alert.type}
                  onClose={clearAlert}
                />
              )}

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
                }}
              />
            </div>
            <div className="p-5 border-t">
              <div className="flex items-center justify-between">
                <p className="font-medium lg:text-lg 4xl:text-xl">
                  {localization.cart.cartTotal}
                </p>
                <p className="text-lg lg:text-xl 4xl:text-2xl font-bold">
                  {cartDetails.subtotal}
                </p>
              </div>
              <button
                title={localization.cart.viewCart}
                className="w-full my-3 md:my-5 btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
                onClick={handleViewCart}
              >
                <span>{localization.cart.viewCart}</span>
              </button>
              <button
                title={localization.cart.checkout}
                className="btn btn-primary w-full uppercase"
              >
                <span>{localization.cart.checkout}</span>
              </button>
            </div>
          </>
        )}
      </div>
      {isOpen && (
        <div
          className={`fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out ${
            isOpen ? "opacity-60" : "opacity-0"
          }`}
        ></div>
      )}
    </div>
  );
};

export default MiniCart;
