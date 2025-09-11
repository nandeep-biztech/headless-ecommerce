import { MegaMenuItem, MoreLink } from "headless-ui-components/Header/MegaMenu";
import { WidgetAPI } from "headless-api-wrapper-types";
import Link from "next/link";
import Image from "next/image";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useProductCard } from "@/hooks/useProductCard";
import { useMegaMenuBuilder } from "@/hooks/useMegaMenuBuilder";
import MegaMenuSkeleton from "./MegaMenuSkeleton";

interface Props {
  megaMenuData: WidgetAPI.MegaMenuResult[];
  isLoadingMegaMenu: boolean;
  setNavbarOpen: () => void;
}

const MegaMenu = ({
  megaMenuData,
  isLoadingMegaMenu,
  setNavbarOpen,
}: Props) => {
  const { storeURL, localization } = useLocalization();
  const {
    handleCardClick,
    handleWishlistClick,
    handleShopNowClick,
    cartAlert,
    clearCartAlert,
    wishlistAlert,
    clearWishlistAlert,
  } = useProductCard("mega-menu", "Mega Menu", setNavbarOpen);
  const {
    menuRef,
    moreRef,
    itemRefs,
    visibleItems,
    overflowItems,
    handleType,
    isCalculating,
  } = useMegaMenuBuilder(megaMenuData);

  const productLocalization = {
    isNew: localization.products.isNew,
    isOnSale: localization.products.isOnSale,
    addToWishlist: localization.products.addToWishlist,
    removeFromWishlist: localization.products.removeFromWishlist,
    addToCart: localization.products.cart,
  };

  return isLoadingMegaMenu || isCalculating ? (
    <MegaMenuSkeleton />
  ) : (
    <ul
      className="flex flex-wrap gap-x-12 border-t border-b *:xl:text-lg *:border-b relative flex-col xl:flex-row *:xl:border-b-0"
      ref={menuRef}
      id="main"
    >
      {visibleItems.map((menuData: WidgetAPI.MegaMenuResult, index: number) => (
        <MegaMenuItem
          key={`${menuData.categoryLink}-${index}`}
          itemRef={(el) => (itemRefs.current[index] = el)}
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
          wishlistAlert={wishlistAlert ?? undefined}
          cartAlert={cartAlert ?? undefined}
          clearWishlistAlert={clearWishlistAlert}
          clearCartAlert={clearCartAlert}
          storeURL={storeURL}
        />
      ))}

      <MoreLink
        LinkComponent={Link}
        overflowItems={overflowItems}
        moreRef={moreRef as React.RefObject<HTMLLIElement>}
        storeCategoryURL={`${storeURL}`}
        moreLabel={localization.general.more}
      />
    </ul>
  );
};

export default MegaMenu;
