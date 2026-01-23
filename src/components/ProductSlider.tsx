"use client";

import swiperConfig, { smallContainerSwiperConfig } from "@/config/swiperConfig";
import { ProductAPI } from "headless-api-wrapper-types";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { SwiperContentSlider } from "headless-ui-components/SwiperSlider";
import { ProductCard } from "headless-ui-components/Product";
import Image from "next/image";
import Link from "next/link";
import { useProductCard } from "@/hooks/useProductCard";

type ProductSliderProps = {
  products: ProductAPI.Product[];
  title?: string;
  isSmallContainer?: boolean;
};

const ProductSlider = ({ products, title, isSmallContainer = false }: ProductSliderProps) => {
  const {
    cartAlert,
    clearCartAlert,
    wishlistAlert,
    clearWishlistAlert,
    checkProductInWishlist,
    getDefaultConfig,
  } = useProductCard("product-sliders", title);

  // Map products and check if they exist in wishlist
  const productsWithWishlist = checkProductInWishlist(products);
  const slides = productsWithWishlist.map((product) => ({
    id: product.id,
    Component: ProductCard,
    props: {
      ImageComponent: Image,
      LinkComponent: Link,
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
        config={isSmallContainer ? smallContainerSwiperConfig : swiperConfig}
        className="mySwiper static"
      />
    </>
  );
};

export default ProductSlider;
