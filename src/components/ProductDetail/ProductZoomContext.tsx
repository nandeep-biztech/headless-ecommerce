"use client";

import {
  createContext,
  useContext,
  useState,
  useRef,
  useCallback,
} from "react";

interface ZoomContextType {
  zoomImage: string | null;
  isZooming: boolean;
  position: { x: number; y: number };
  setZoomImage: (src: string | null) => void;
  setIsZooming: (value: boolean) => void;
  updatePosition: (x: number, y: number) => void;
  preloadImage: (src: string) => void;
}

const ZoomContext = createContext<ZoomContextType | null>(null);

export const ProductZoomProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const [isZooming, setIsZooming] = useState(false);
  const [position, setPosition] = useState({ x: 50, y: 50 });

  const preloadCache = useRef<Record<string, boolean>>({});

  const updatePosition = useCallback((x: number, y: number) => {
    const clampedX = Math.max(0, Math.min(100, x));
    const clampedY = Math.max(0, Math.min(100, y));
    setPosition({ x: clampedX, y: clampedY });
  }, []);

  const preloadImage = useCallback((src: string) => {
    if (preloadCache.current[src]) return;
    const img = new Image();
    img.src = src;
    preloadCache.current[src] = true;
  }, []);

  return (
    <ZoomContext.Provider
      value={{
        zoomImage,
        isZooming,
        position,
        setZoomImage,
        setIsZooming,
        updatePosition,
        preloadImage,
      }}
    >
      {children}
    </ZoomContext.Provider>
  );
};

export const useProductZoom = () => {
  const context = useContext(ZoomContext);
  if (!context) throw new Error("useProductZoom must be used inside Provider");
  return context;
};