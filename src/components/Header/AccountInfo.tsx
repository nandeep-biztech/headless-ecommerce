import Image from "next/image";
import React from "react";

interface Props {
  setIsDrawerOpen: (isDrawerOpen: boolean) => void;
}

const AccountInfo = ({ setIsDrawerOpen }: Props) => {
  return (
    <div className="flex items-center ps-8 gap-x-4 md:gap-x-6">
      <div className="relative group">
        <a
          href="/home"
          className="flex items-center justify-end duration-300 ease-in hover:text-primary"
          title="My Account"
        >
          <p className="flex items-center justify-center">
            <Image
              src="/images/icons/user.svg"
              width="19"
              height="22"
              alt="Savan"
              title="Savan"
              className="min-w-[18px] sm:min-w-4"
            />
          </p>
          <span className="hidden">Hi, Savan</span>
        </a>
        <ul className="dropdown-submenu ">
          <li>
            <a href="/home" title="Account Information">
              Account Information
            </a>
          </li>
          <li>
            <a href="/home" title="Address">
              Address
            </a>
          </li>
          <li>
            <a href="/home" title="My Order">
              My Order
            </a>
          </li>
          <li>
            <a href="/home" title="My Wishlist">
              My Wishlist
            </a>
          </li>
          <li>
            <a href="/home" title="Review">
              Review
            </a>
          </li>
          <li>
            <a href="/home" title="Sign Out">
              Sign Out
            </a>
          </li>
        </ul>
      </div>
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
            1
          </span>
        </button>
      </div>
    </div>
  );
};

export default AccountInfo;
