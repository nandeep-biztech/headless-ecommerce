import Image from "next/image";
import React, { useContext } from "react";
import MyAccountDropdown from "./MyAccountDropdown";
import Link from "next/link";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { ROUTES } from "@/constants/route";
import { useWishlistContext } from "@/contexts/WishlistContext";
import { useCartDetails } from "@/contexts/CartContext";

interface Props {
  setIsDrawerOpen: (isDrawerOpen: boolean) => void;
}

const AccountInfo = ({ setIsDrawerOpen }: Props) => {
  const { isLoggedIn } = useCustomerInfo();
  const { storeURL } = useContext(LocalizationContext);
  const { items } = useWishlistContext();

  const wishlistRedirectionURL = () => {
    return isLoggedIn
      ? `${storeURL}${ROUTES.MYACCOUNT_WISHLIST}`
      : `${storeURL}${ROUTES.LOGIN}`;
  };

  const { cartDetails } = useCartDetails();
  return (
    <div className="flex items-center ps-8 gap-x-4 md:gap-x-6">
      <MyAccountDropdown />
      <div className="relative">
        <Link href={wishlistRedirectionURL()} title="Wishlist" prefetch>
          <Image
            src="/images/icons/wishlist.svg"
            width="24"
            height="24"
            alt="Wishlist items"
            title="Wishlist items"
            className="min-w-6"
          />
          {Boolean(items.length) && (
            <span className="absolute -top-2 -right-2 inline-flex justify-center items-center rounded-xl text-[11px] leading-4 text-white h-4 min-w-4 text-nowrap text-center bg-error">
              {items.length}
            </span>
          )}
        </Link>
      </div>
      <div className="relative flex">
        <button title="Cart" onClick={() => setIsDrawerOpen(true)}>
          <Image
            src="/images/icons/cart.svg"
            width="24"
            height="24"
            alt="Cart items"
            title="Cart Items"
            className="min-w-6"
          />
          <span className="absolute -top-1.5 -right-2 inline-flex justify-center items-center rounded-xl text-[11px] leading-4 text-white font-medium h-4 min-w-4 text-nowrap text-center bg-error">
            {cartDetails.items?.length || 0}
          </span>
        </button>
      </div>
    </div>
  );
};

export default AccountInfo;
