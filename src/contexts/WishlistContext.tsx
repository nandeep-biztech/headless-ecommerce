import { createContext, useContext, useMemo, useState } from "react";

interface WishlistContext {
  wishlistItems: string[];
  setWishlistItems: (items: string[]) => void;
  wishlistCount: number | null;
  setWishlistCount: (count: number | null) => void;
}

const contextData: WishlistContext = {
  wishlistItems: [],
  setWishlistItems: () => {},
  wishlistCount: null,
  setWishlistCount: () => {},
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
  const [wishlistCount, setWishlistCount] = useState<number | null>(null);

  const value = useMemo(() => {
    return {
      wishlistCount,
      setWishlistCount,
      wishlistItems,
      setWishlistItems,
    };
  }, [wishlistCount, setWishlistCount, wishlistItems, setWishlistItems]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};
