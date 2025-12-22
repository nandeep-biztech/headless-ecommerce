import { ROUTES } from "@/constants/route";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useAuthenticate } from "@/hooks/useAuthenticate";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const MyAccountDropdown = () => {
  const { customerInfo, isLoggedIn, isLoading } = useCustomerInfo();
  const { storeURL, localization } = useLocalization();
  const { handleLogout } = useAuthenticate();
  return (
    <div className="relative group">
      <div
        className="flex items-center justify-end duration-300 ease-in hover:text-primary cursor-pointer"
        title={localization.customer.account.myAccount}
      >
        <p className="flex items-center justify-center">
          <Image
            src="/images/icons/user.svg"
            width="19"
            height="22"
            alt={localization.customer.account.myAccount}
            title={localization.customer.account.myAccount}
            className="min-w-[18px] sm:min-w-4"
            priority
            loading="eager"
            unoptimized
          />
        </p>
        {isLoading ? (
          <span className="hidden sm:inline ms-2">
            <span className="inline-block w-16 h-5 bg-gray-300 animate-pulse rounded"></span>
          </span>
        ) : (
          isLoggedIn && (
            <span className="hidden sm:inline ms-2 truncate max-w-[70px]">
              {localization.general.greetingMsg}, {customerInfo?.firstname}
            </span>
          )
        )}
      </div>
      {isLoggedIn ? (
        <ul className="dropdown-submenu">
          <li>
            <Link
              href={`${storeURL}${ROUTES.MYACCOUNT_INFORMATION}`}
              title={localization.customer.account.accountInformation}
            >
              {localization.customer.account.accountInformation}
            </Link>
          </li>
          <li>
            <Link
              href={`${storeURL}${ROUTES.MYACCOUNT_ADDRESS}`}
              title={localization.customer.account.addressBook}
            >
              {localization.customer.account.addressBook}
            </Link>
          </li>
          <li>
            <Link
              href={`${storeURL}${ROUTES.MYACCOUNT_ORDERS}`}
              title={localization.customer.account.orders}
            >
              {localization.customer.account.orders}
            </Link>
          </li>
          <li>
            <Link
              href={`${storeURL}${ROUTES.MYACCOUNT_WISHLIST}`}
              title={localization.customer.account.wishlist}
            >
              {localization.customer.account.wishlist}
            </Link>
          </li>
          <li>
            <Link
              href="#"
              title={localization.customer.account.signout}
              onClick={(e) => {
                e.preventDefault();
                handleLogout();
              }}
            >
              {localization.customer.account.signout}
            </Link>
          </li>
        </ul>
      ) : (
        <ul className="dropdown-submenu">
          <li>
            <Link
              href={`${storeURL}${ROUTES.LOGIN}`}
              title={localization.customer.account.login}
            >
              {localization.customer.account.login}
            </Link>
          </li>
          <li>
            <Link
              href={`${storeURL}${ROUTES.REGISTER}`}
              title={localization.customer.account.signup}
            >
              {localization.customer.account.signup}
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
};

export default MyAccountDropdown;
