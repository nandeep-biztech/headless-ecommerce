import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface WishlistContext {
  items: string[];
  updateItems: (newItems: string[]) => void;
  removeItems: (item: string) => void;
}

const contextData: WishlistContext = {
  items: [],
  updateItems: () => {},
  removeItems: () => {},
};

const WishlistContext = createContext(contextData);

export const useWishlistContext = (): WishlistContext =>
  useContext(WishlistContext);

export const WishlistProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [wishlistItems, setWishlistItems] = useState<string[]>([]);

  const updateItems = useCallback(
    (newItems: string[]) => {
      setWishlistItems((prevItems) => {
        const uniqueItems = Array.from(new Set([...prevItems, ...newItems]));
        if (
          uniqueItems.length === prevItems.length &&
          uniqueItems.every((item, index) => item === prevItems[index])
        ) {
          return prevItems;
        }
        return uniqueItems;
      });
    },
    [setWishlistItems]
  );

  const removeItems = useCallback(
    (item: string) => {
      setWishlistItems((wishlistItems) =>
        wishlistItems.filter((i) => i !== item)
      );
    },
    [setWishlistItems]
  );

  const value = useMemo(() => {
    return {
      items: wishlistItems || [],
      updateItems,
      removeItems,
    };
  }, [wishlistItems, updateItems, removeItems]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};
