"use client";
import { ROUTES } from "@/constants/route";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useAuthenticate } from "@/hooks/useAuthenticate";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const MyAccountDropdown = () => {
  const { customerInfo, isLoggedIn, isLoading } = useCustomerInfo();
  const { storeURL } = useLocalization();
  const { handleLogout } = useAuthenticate();
  return (
    <div className="relative group">
      <Link
        href={
          isLoggedIn
            ? `${storeURL}${ROUTES.HOME}`
            : `${storeURL}${ROUTES.LOGIN}`
        }
        className="flex items-center justify-end duration-300 ease-in hover:text-primary"
        title="My Account"
      >
        <p className="flex items-center justify-center">
          <Image
            src="/images/icons/user.svg"
            width="19"
            height="22"
            alt="My Account"
            title="My Account"
            className="min-w-[18px] sm:min-w-4"
          />
        </p>
        {isLoading ? (
           <span className="inline-block w-24 h-6 bg-gray-300 animate-pulse rounded ms-2"></span>
        ) : isLoggedIn && (
          <span className="hidden sm:inline ms-2">
            Hi, {customerInfo?.firstname}
          </span>
        )}
        
      </Link>
      {isLoggedIn ? (
        <ul className="dropdown-submenu">
          <li>
            <Link
              href={`${storeURL}${ROUTES.MYACCOUNT_EDIT}`}
              title="Account Information"
            >
              Account Information
            </Link>
          </li>
          <li>
            <a href="/address" title="Address">
              Address
            </a>
          </li>
          <li>
            <a href="/orders" title="My Orders">
              My Orders
            </a>
          </li>
          <li>
            <a href="/wishlist" title="My Wishlist">
              My Wishlist
            </a>
          </li>
          <li>
            <a href="/reviews" title="Review">
              Review
            </a>
          </li>
          <li>
            <Link
              href="#"
              title="Sign Out"
              onClick={(e) => {
                e.preventDefault();
                handleLogout();
              }}
            >
              Sign Out
            </Link>
          </li>
        </ul>
      ) : (
        <ul className="dropdown-submenu">
          <li>
            <Link href={`${storeURL}${ROUTES.LOGIN}`} title="Login">
              Login
            </Link>
          </li>
          <li>
            <Link href={`${storeURL}${ROUTES.REGISTER}`} title="Sign Up">
              Sign Up
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
};

export default MyAccountDropdown;
