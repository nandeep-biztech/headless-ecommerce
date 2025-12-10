"use client";

import { ProductAPI } from "headless-api-wrapper-types";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { SwiperContentSlider } from "headless-ui-components/SwiperSlider";
import { ProductCard } from "headless-ui-components/Product";
import Image from "next/image";
import Link from "next/link";
import { brandedProductSwiperConfig } from "@/config/swiperConfig";
import { useProductCard } from "@/hooks/useProductCard";

interface Props {
  products: ProductAPI.Product[];
}

const BrandedProductSlider = ({ products }: Props) => {
  const {
    cartAlert,
    clearCartAlert,
    wishlistAlert,
    clearWishlistAlert,
    checkProductInWishlist,
    getDefaultConfig,
  } = useProductCard("product-sliders", "Branded Products");

  const productsWithWishlist = checkProductInWishlist(products);
  const slides = productsWithWishlist.map((product) => ({
    id: product.id,
    Component: ProductCard,
    props: {
      ImageComponent: Image,
      LinkComponent: Link,
      cardTheme: "modern",
      showRatings: false,
      ...getDefaultConfig(product),
    },
  }));

  return (
    <>
      {wishlistAlert && (
        <Alert
          message={wishlistAlert.message}
          type={wishlistAlert.type}
          onClose={clearWishlistAlert}
          LinkComponent={Link}
          link={wishlistAlert.link}
          linkText={wishlistAlert.linkText}
          afterLinkMessage={wishlistAlert.afterLinkMessage}
        />
      )}
      {cartAlert && (
        <Alert
          message={cartAlert.message}
          type={cartAlert.type}
          onClose={clearCartAlert}
        />
      )}
      <SwiperContentSlider
        slides={slides}
        config={brandedProductSwiperConfig}
        className="rounded-lg static"
      />
    </>
  );
};

export default BrandedProductSlider;
