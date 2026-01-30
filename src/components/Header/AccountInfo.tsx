import Image from "next/image";
import MyAccountDropdown from "./MyAccountDropdown";
import Link from "next/link";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { ROUTES } from "@/constants/route";
import { useWishlistItems } from "@/contexts/WishlistContext";
import { useCartDetails } from "@/contexts/CartContext";
import { useSetting } from "@/contexts/SettingContext";
import { QuoteCounter } from "headless-rfq/QuoteCounter";
import { useLogoContext } from "@/contexts/LogoContext";
import { useState } from "react";

const AccountInfo = () => {
  const { isLoggedIn } = useCustomerInfo();
  const { setIsDrawerOpen } = useLogoContext();
  const { storeURL, localization } = useLocalization();
  const { wishlistCount } = useWishlistItems();
  const { designerSettings } = useSetting();

  const wishlistRedirectionURL = () => {
    return isLoggedIn
      ? `${storeURL}${ROUTES.MYACCOUNT_WISHLIST}`
      : `${storeURL}${ROUTES.LOGIN}`;
  };

  const { cartDetails, isLoading } = useCartDetails();
  const [isCartImageLoaded, setIsCartImageLoaded] = useState(false);

  const handleCartImageLoad = () => {
    setIsCartImageLoaded(true);
  };

  return (
    <div className="flex items-center ps-4 gap-x-3 md:gap-x-6">
      <MyAccountDropdown />
      <div className="relative">
        <Link href={wishlistRedirectionURL()} title="Wishlist">
          <Image
            src="/images/icons/wishlist.svg"
            width="24"
            height="24"
            alt="Wishlist items"
            title="Wishlist items"
            className="min-w-6"
            priority
            loading="eager"
            unoptimized
          />
          {Boolean(wishlistCount) && isLoggedIn && (
            <span className="absolute -top-2 -right-2 inline-flex justify-center items-center rounded-xl text-[11px] leading-4 text-white h-4 min-w-4 text-nowrap text-center bg-error">
              {wishlistCount}
            </span>
          )}
        </Link>
      </div>
      <div className="relative flex">
        <button onClick={() => setIsDrawerOpen(true)}>
          <Image
            src="/images/icons/cart.svg"
            width="24"
            height="24"
            alt={localization.cart.cart}
            title={localization.cart.cart}
            className="min-w-6"
            priority
            loading="eager"
            unoptimized
            onLoad={handleCartImageLoad}
          />
          {isCartImageLoaded && (
            <span className={`absolute -top-1.5 -right-2 inline-flex justify-center items-center rounded-xl text-[9px] leading-4 text-white h-4 text-nowrap font-medium text-center  ${isLoading ? "bg-gray-50 min-w-4" : "bg-error px-1"}`}>
              {isLoading ? <i className="fa-solid fa-spinner fa-spin text-gray-400 text-base p-1 rounded-full"></i> : cartDetails.cartCount}
            </span>
          )}
        </button>
      </div>
      {designerSettings.rfqEnable && (
        <QuoteCounter
          LinkComponent={Link}
          ImageComponent={Image}
          imagePath={"/images/icons/quote-icon.svg"}
        />
      )}
    </div>
  );
};

export default AccountInfo;
