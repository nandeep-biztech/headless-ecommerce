import { useCallback, useEffect, useRef, useState } from "react";
import { WidgetAPI } from "headless-api-wrapper-types";
import { useWishlistItems } from "@/contexts/WishlistContext";

export const useMegaMenuBuilder = (megaMenuData: WidgetAPI.MegaMenuResult[]) => {
  const menuRef = useRef<HTMLUListElement>(null);
  const moreRef = useRef<HTMLLIElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const { wishlistItems } = useWishlistItems();
  const [visibleItems, setVisibleItems] = useState(megaMenuData);
  const [overflowItems, setOverflowItems] = useState<
    WidgetAPI.MegaMenuResult[]
  >([]);

  const calculateItemWidth = useCallback((text: string) => {
    if (!menuRef.current) return 0;

    const tempEl = document.createElement("li");
    tempEl.innerHTML = `<a class="block peer py-4 xl:group-hover/megamenu:text-primary text-nowrap" title="${text}">${text}</a>`;
    tempEl.className =
      "group/megamenu flex items-center flex-wrap justify-between";
    Object.assign(tempEl.style, { position: "absolute", visibility: "hidden" });

    menuRef.current.appendChild(tempEl);
    const width = tempEl.offsetWidth + 48; // Include gap width
    menuRef.current.removeChild(tempEl);

    return width;
  }, []);

  const handleType = useCallback((menuDetails: WidgetAPI.MegaMenuResult) => {
    let menuType = menuDetails.contentToDisplay;

    if (menuType === "category") {
      const hasNoSubItems =
        menuDetails.subCategory.length === 0 &&
        menuDetails.subProduct?.length === 0;

      if (menuDetails.megaMenuView === "horizontal") {
        menuType = hasNoSubItems ? "custom_link" : "megamenu";
      } else if (menuDetails.megaMenuView === "vertical") {
        menuType = hasNoSubItems ? "custom_link" : "menu";
      }
    }

    return menuType;
  }, []);

  const calculateMenu = useCallback(() => {
    if (!menuRef.current || !moreRef.current) return;

    const containerWidth = menuRef.current.offsetWidth;
    const moreWidth = moreRef.current.offsetWidth || 80;
    let usedWidth = 0;
    const newVisibleItems: WidgetAPI.MegaMenuResult[] = [];
    const newOverflowItems: WidgetAPI.MegaMenuResult[] = [];

    megaMenuData.forEach((item, index) => {
      const el = itemRefs.current[index];
      let width = el
        ? el.offsetWidth + 48
        : calculateItemWidth(item.categoryName);
      if (handleType(item) !== "custom_link") width += 20;

      (usedWidth + width + moreWidth <= containerWidth
        ? newVisibleItems
        : newOverflowItems
      ).push(item);
      usedWidth += width;
    });

    setVisibleItems(
      newVisibleItems.map((megaMenu) => ({
        ...megaMenu,
        subProduct: megaMenu.subProduct?.map((product) => ({
          ...product,
          isWishlist: wishlistItems?.includes(product?.sku ?? "") || false,
        })),
      }))
    );
    setOverflowItems(newOverflowItems);
  }, [megaMenuData, wishlistItems, calculateItemWidth, handleType]);

  useEffect(() => {
    calculateMenu();
    const handleResize = () => calculateMenu();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [calculateMenu]);

  return {
    menuRef,
    moreRef,
    itemRefs,
    visibleItems,
    overflowItems,
    handleType,
  };
};
