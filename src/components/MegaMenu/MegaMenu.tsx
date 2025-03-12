import React, { useCallback, useContext } from "react";
import { MegaMenuItem } from "headless-ui-components/Header/MegaMenu";
import { ProductAPI, WidgetAPI } from "headless-api-wrapper-types";
import Link from "next/link";
import Image from "next/image";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { ROUTES } from "@/constants/route";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { useRouter } from "next/navigation";
import { getProductDetailUrl } from "@/utils/category";
import { useWishlist } from "@/hooks/useWishlist";
import { useWishlistContext } from "@/contexts/WishlistContext";

interface Props {
	megaMenuData: WidgetAPI.MegaMenuResult[];
	setNavbarOpen: () => void;
}

const MegaMenu = ({ megaMenuData, setNavbarOpen }: Props) => {
	const { addItemToWishlist, removeItemFromWishlist } =
    useWishlist();
  const { storeURL, localization } = useContext(LocalizationContext);
	const router = useRouter();
	const { wishlistItems } = useWishlistContext();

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

	const handleCardClick = useCallback(
    (product: ProductAPI.Product) => {
			setNavbarOpen();
      router.push(
        getProductDetailUrl(storeURL, product.customAttributes.urlKey)
      );
    },
    [router, storeURL]
  );

  const handleShopNowClick = useCallback(
    (product: ProductAPI.Product) => {
			setNavbarOpen();
      handleCardClick(product);
    },
    [handleCardClick]
  );

  const handleWishlistClick = useCallback(
    async (product: ProductAPI.Product) => {
      const action = product.isWishlist
        ? removeItemFromWishlist({ sku: product.sku })
        : addItemToWishlist({ sku: product.sku, qty: 1 });

      await action.then((response) => {
        if (response) product.isWishlist = !product.isWishlist;
				return true;
      });
			return false;
    },
    [addItemToWishlist, removeItemFromWishlist]
  );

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
				/>
			))}
		</ul>
	);
};

export default MegaMenu;
