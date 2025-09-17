import { useCallback, useEffect, useRef, useState } from "react";
import { WidgetAPI } from "headless-api-wrapper-types";
import { useWishlistItems } from "@/contexts/WishlistContext";
import { isMobile, isTablet } from "@/utils/helpers";

export const useMegaMenuBuilder = (
  megaMenuData: WidgetAPI.MegaMenuResult[]
) => {
  const menuRef = useRef<HTMLUListElement>(null);
  const moreRef = useRef<HTMLLIElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const { wishlistItems } = useWishlistItems();
  const [visibleItems, setVisibleItems] = useState(megaMenuData);
  const [overflowItems, setOverflowItems] = useState<
    WidgetAPI.MegaMenuResult[]
  >([]);
  const [isCalculating, setIsCalculating] = useState(false);

  const calculateItemWidth = useCallback((text: string, type: string) => {
    if (!menuRef.current) return 0;

    const tempEl = document.createElement("li");
    tempEl.innerHTML = `<a class="block py-4 text-nowrap ${
      type === "custom_link"
        ? ""
        : "peer xl:group-hover/" + type + ":text-primary"
    }" title="${text}">${text}</a>`;
    tempEl.className =
      type === "custom_link"
        ? "flex items-center flex-wrap"
        : `group/${type} flex items-center flex-wrap justify-between`;
    Object.assign(tempEl.style, {
      position: "absolute",
      visibility: "hidden",
      top: "-9999px",
      left: "-9999px",
    });

    menuRef.current.appendChild(tempEl);

    // Use getBoundingClientRect instead of offsetWidth for better performance
    const width = tempEl.getBoundingClientRect().width + 48; // Include gap width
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

    // If no mega menu data, don't calculate
    if (!megaMenuData || megaMenuData.length === 0) {
      setVisibleItems([]);
      setOverflowItems([]);
      return;
    }

    if (isMobile() || isTablet()) {
      // On mobile, show all items in visibleItems without setting calculating state
      setVisibleItems(
        megaMenuData.map((megaMenu) => ({
          ...megaMenu,
          subProduct: megaMenu.subProduct?.map((product) => ({
            ...product,
            isWishlist: wishlistItems?.includes(product?.sku ?? "") || false,
          })),
        }))
      );
      setOverflowItems([]);
      return;
    }

    // Only set calculating state for desktop
    setIsCalculating(true);

    try {
      if (!menuRef.current || !moreRef.current) {
        return;
      }

      // Use requestAnimationFrame to batch DOM reads and prevent forced reflows
      requestAnimationFrame(() => {
        const moreWidth = moreRef.current!.getBoundingClientRect().width || 63;
        const containerWidth = Math.max(
          menuRef.current!.getBoundingClientRect().width - moreWidth,
          1160
        );
        let usedWidth = 0;
        const newVisibleItems: WidgetAPI.MegaMenuResult[] = [];
        const newOverflowItems: WidgetAPI.MegaMenuResult[] = [];

        megaMenuData.forEach((item) => {
          const type = handleType(item);
          let width = calculateItemWidth(item.categoryName, type);
          if (type !== "custom_link") width += 20;

          (usedWidth + width <= containerWidth
            ? newVisibleItems
            : newOverflowItems
          ).push(item);
          usedWidth += width;
        });

        // If only one item overflows, show it instead of putting it in "More"
        if (newOverflowItems.length === 1) {
          newVisibleItems.push(newOverflowItems[0]);
          newOverflowItems.length = 0;
        }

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
      });
    } finally {
      setIsCalculating(false);
    }
  }, [megaMenuData, wishlistItems, calculateItemWidth, handleType]);

  useEffect(() => {
    calculateMenu();

    // Debounce resize handler to prevent excessive calculations
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        calculateMenu();
      }, 100); // 100ms debounce
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimeout);
    };
  }, [calculateMenu]);

  return {
    menuRef,
    moreRef,
    itemRefs,
    visibleItems,
    overflowItems,
    handleType,
    isCalculating,
  };
};
