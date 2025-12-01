import Image from "next/image";
import MyAccountDropdown from "./MyAccountDropdown";
import Link from "next/link";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { ROUTES } from "@/constants/route";
import { useWishlistItems } from "@/contexts/WishlistContext";
import { useCartDetails } from "@/contexts/CartContext";
import { useSetting } from "@/contexts/SettingContext";
// import { QuoteCounter } from "headless-rfq/Quote";
import { useQuoteDetails } from "headless-rfq/contexts";
import { useLogoContext } from "@/contexts/LogoContext";

const AccountInfo = () => {
  const { isLoggedIn } = useCustomerInfo();
  const { setIsDrawerOpen } = useLogoContext();
  const { storeURL, localization } = useLocalization();
  const { wishlistCount } = useWishlistItems();
  const { designerSettings } = useSetting();
  const { quoteDetails } = useQuoteDetails();
  console.log("AccountInfo", quoteDetails);

  const wishlistRedirectionURL = () => {
    return isLoggedIn
      ? `${storeURL}${ROUTES.MYACCOUNT_WISHLIST}`
      : `${storeURL}${ROUTES.LOGIN}`;
  };

  const { cartDetails } = useCartDetails();
  return (
    <div className="flex items-center ps-8 gap-x-3 md:gap-x-6">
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
        <button
          onClick={() => {
            setIsDrawerOpen(true);
            console.log("cart mini");
          }}
        >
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
          />
          <span className="absolute -top-1.5 -right-2 inline-flex justify-center items-center rounded-xl text-[11px] leading-4 text-white h-4 min-w-4 text-nowrap font-medium text-center bg-error">
            {cartDetails.cartCount}
          </span>
        </button>
      </div>
      {designerSettings.rfqEnable && (
        <div className="relative flex">
          <Link href={`${storeURL}${ROUTES.QUOTE}`}>
            <Image
              src={"/images/icons/quote-icon.svg"}
              width="24"
              height="24"
              alt={localization.quote.quote}
              title={localization.quote.quote}
              className="min-w-6"
              priority
              loading="eager"
              unoptimized
            />
            <span className="absolute -top-1.5 -right-2 inline-flex justify-center items-center rounded-xl text-[11px] leading-4 text-white h-4 min-w-4 text-nowrap font-medium text-center bg-error">
              {quoteDetails.quoteCount}
            </span>
          </Link>
        </div>
      )}
    </div>
  );
};

export default AccountInfo;
