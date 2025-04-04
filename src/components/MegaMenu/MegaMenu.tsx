import React, { useContext } from "react";
import { MegaMenuItem } from "headless-ui-components/Header/MegaMenu";
import { WidgetAPI } from "headless-api-wrapper-types";
import Link from "next/link";
import Image from "next/image";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { ROUTES } from "@/constants/route";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { useWishlistItems } from "@/contexts/WishlistContext";
import { useProductCard } from "@/hooks/useProductCard";

interface Props {
  megaMenuData: WidgetAPI.MegaMenuResult[];
  setNavbarOpen: () => void;
}

const MegaMenu = ({ megaMenuData, setNavbarOpen }: Props) => {
  const { storeURL, localization } = useContext(LocalizationContext);
  const { wishlistItems } = useWishlistItems();
  const {
    handleCardClick,
    handleWishlistClick,
    handleShopNowClick,
    cartAlert,
    clearCartAlert,
    wishlistAlert,
    clearWishlistAlert,
  } = useProductCard("mega-menu", setNavbarOpen);

  // Map products and check if they exist in wishlist
  const megaMenuWithWishlist = megaMenuData.map((megaMenu) => ({
    ...megaMenu,
    subProduct: megaMenu?.subProduct?.map((product) => ({
      ...product,
      isWishlist: wishlistItems?.includes(product?.sku ?? "") || false,
    })),
  }));

  const hasNoSubItems = (menuDetails: WidgetAPI.MegaMenuResult) => {
    return (
      menuDetails?.subCategory.length === 0 &&
      menuDetails?.subProduct?.length === 0
    );
  };
  const handleType = (menuDetails: WidgetAPI.MegaMenuResult) => {
    if (menuDetails.contentToDisplay === "category") {
      if (menuDetails.megaMenuView === "horizontal") {
        return hasNoSubItems(menuDetails) ? "custom_link" : "megamenu";
      } else if (menuDetails.megaMenuView === "vertical") {
        return hasNoSubItems(menuDetails) ? "custom_link" : "menu";
      }
    }
    return menuDetails.contentToDisplay;
  };

  const productLocalization = {
    isNew: localization.products.isNew,
    isOnSale: localization.products.isOnSale,
    addToWishlist: localization.products.addToWishlist,
    removeFromWishlist: localization.products.removeFromWishlist,
  };

	return (
		<ul className="flex flex-wrap gap-x-12 border-t border-b *:xl:text-lg *:border-b relative flex-col xl:flex-row *:xl:border-b-0">
			{megaMenuWithWishlist.map((menuData: WidgetAPI.MegaMenuResult) => (
				<MegaMenuItem
					key={menuData.categoryLink}
					LinkComponent={Link}
					ImageComponent={Image}
					defaultImagePath={DEFAULT_IMAGE_PATH}
					megaMenuDetails={menuData}
					type={handleType(menuData)}
					storeCategoryURL={`${storeURL}${ROUTES.CATEGORY_PRODUCT_CMS_PAGE}`}
					storeProductURL={`${storeURL}${ROUTES.CATEGORY_PRODUCT_CMS_PAGE}`}
					handleCardClick={handleCardClick}
					handleWishlistClick={handleWishlistClick}
					handleShopNowClick={handleShopNowClick}
					productLocalization={productLocalization}
					setNavbarOpen={setNavbarOpen}
					wishlistAlert={wishlistAlert}
					cartAlert={cartAlert}
					clearWishlistAlert={clearWishlistAlert}
					clearCartAlert={clearCartAlert}
				/>
			))}
		</ul>
	);
};

export default MegaMenu;
