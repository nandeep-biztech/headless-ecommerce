"use client";
import { COOKIE_STORAGE_KEY, LOCAL_STORAGE_KEY } from "@/constants/customer";
import MyWishlistLayout from "./MyWishlistLayout";
import { addToWishlist } from "@/actions/wishlist";
import { ROUTES } from "@/constants/route";
import { redirect, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import Cookies from "js-cookie";
import { useLocalization } from "@/contexts/LocalizationContext";
import ProductListSectionSkeleton from "@/components/ProductList/Skeleton/ProductListSectionSkeleton";
import { View } from "@/types/productList.types";
import { isMobile } from "@/utils/helpers";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { useWishlist } from "@/hooks/useWishlist";

export default function Page() {
  const searchParams = useSearchParams();
  const processWishlist = searchParams.get("processWishlist") === "true";
  const [isProcessing, setIsProcessing] = useState(processWishlist);
  const { localization } = useLocalization();
  const currentView = useMemo(
    () => (isMobile() ? "list" : searchParams.get("view") ?? "grid"),
    [searchParams]
  );
  const { alert, showAlert, clearAlert } = useAlert();
  const { fetchWishlistCount } = useWishlist();

  const handleSocialLoginParam = useCallback(
    (socialLoginParam: string | null) => {
      if (socialLoginParam === "true") {
        localStorage.setItem(LOCAL_STORAGE_KEY.IS_LOGGED_IN, "true");
      }
    },
    [searchParams]
  );

  useEffect(() => {
    if (processWishlist) {
      const processWishlistFunction = async () => {
        const pendingWishlistCookie = Cookies.get(
          COOKIE_STORAGE_KEY.PENDING_WISHLIST_ITEM
        );
        if (pendingWishlistCookie) {
          const pendingItemData = JSON.parse(pendingWishlistCookie);
          const response = await addToWishlist(pendingItemData, true);
          const socialLoginParam = searchParams.get("socialLogin");
          handleSocialLoginParam(socialLoginParam);
          await fetchWishlistCount();
          if (response?.status === "success") {
            showAlert(
              response?.message ??
                localization.messages.wishlist.addToWishlistSuccess,
              "success"
            );
          } else {
            showAlert(
              response?.message ??
                localization.messages.wishlist.addToWishlistError,
              "error"
            );
          }
          redirect(`${ROUTES.MYACCOUNT_WISHLIST}`);
        }
        setIsProcessing(false); // Fallback: not redirected, allow render
      };
      processWishlistFunction();
    } else {
      setIsProcessing(false);
    }
  }, [processWishlist]);

  if (isProcessing)
    return (
      <div className="border rounded-lg p-4 lg:p-7">
        <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex items-center justify-between flex-wrap md:flex-nowrap max-[767px]:relative">
          <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium w-full md:w-2/5 md:truncate md:pe-4">
            {localization.customer.account.wishlist}
          </h3>
        </div>
        <ProductListSectionSkeleton
          view={currentView as View}
          displayPaginationSkeleton={false}
          displayListHeaderSkeleton={false}
        />
      </div>
    );

  return (
    <>
      <MyWishlistLayout
        processWishlistAlert={alert}
        processWishlistClearAlert={clearAlert}
      />
    </>
  );
}
