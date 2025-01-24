import Image from "next/image";
import React from "react";
import MyAccountDropdown from "./MyAccountDropdown";
import { useCartDetails } from "@/contexts/CartContext";

interface Props {
  setIsDrawerOpen: (isDrawerOpen: boolean) => void;
}

const AccountInfo = ({ setIsDrawerOpen }: Props) => {
  const { cartDetails } = useCartDetails();
  return (
    <div className="flex items-center ps-8 gap-x-4 md:gap-x-6">
      <MyAccountDropdown />
      <div className="relative">
        <a href="/home" title="Wishlist">
          <Image
            src="/images/icons/wishlist.svg"
            width="24"
            height="24"
            alt="Wishlist items"
            title="Wishlist items"
            className="min-w-6"
          />
          <span className="absolute -top-2 -right-2 inline-flex justify-center items-center rounded-xl text-[11px] leading-4 text-white h-4 min-w-4 text-nowrap text-center bg-error">
            1
          </span>
        </a>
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
          <span className="absolute -top-1.5 -right-2 inline-flex justify-center items-center rounded-xl text-[11px] leading-4 text-white h-4 min-w-4 text-nowrap text-center bg-error">
            {cartDetails.items?.length || 0}
          </span>
        </button>
      </div>
    </div>
  );
};

export default AccountInfo;
