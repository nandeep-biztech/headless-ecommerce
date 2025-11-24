/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

interface ArtistMarketplaceSellYourArtProps {
  href: string;
  type: "desktop" | "mobile";
  LinkComponent: React.ComponentType<any>;
}

const ArtistMarketplaceSellYourArt = ({
  href,
  type,
  LinkComponent,
}: ArtistMarketplaceSellYourArtProps) => {
  const handleClick = () => {
    // Navigation is handled by Link component
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLAnchorElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  return type == "desktop" ? (
    <div className="pe-3">
      <LinkComponent
        href={href}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        aria-label="Sell Your Art"
        className="inline-flex items-center justify-center px-6 py-3 bg-white border border-red-500 text-red-500 rounded-full font-medium text-base transition-all duration-300 ease-in hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        target="_blank"
      >
        Sell Your Art
      </LinkComponent>
    </div>
  ) : (
    <div className="px-2">
      <LinkComponent
        href={href}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        aria-label="Sell Your Art"
        className="inline-flex items-center justify-center px-2 py-1 bg-white border border-red-500 text-red-500 rounded-full font-medium text-base transition-all duration-300 ease-in hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        target="_blank"
      >
        Sell Your Art
      </LinkComponent>
    </div>
  );
};

export default ArtistMarketplaceSellYourArt;