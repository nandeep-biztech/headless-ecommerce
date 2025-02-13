import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface WishlistContext {
  wishlistCount: number | null;
  updateCount: (count: number | null) => void;
}

const contextData: WishlistContext = {
  wishlistCount: null,
  updateCount: () => {},
};

const WishlistContext = createContext(contextData);

export const useWishlistContext = (): WishlistContext =>
  useContext(WishlistContext);

export const WishlistProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [wishlistCount, setWishlistCount] = useState<number | null>(null);

  const updateCount = useCallback(
    (count: number | null) => {
      setWishlistCount(count);
    },
    [setWishlistCount]
  );

  const value = useMemo(() => {
    return {
      wishlistCount,
      updateCount,
    };
  }, [wishlistCount, updateCount]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};
