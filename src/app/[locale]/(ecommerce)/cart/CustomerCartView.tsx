"use client";
import CartPageSkeleton from "@/components/CartPageSkeleton";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { ROUTES } from "@/constants/route";
import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useCart } from "@/hooks/useCart";
import { Breadcrumb, CustomerCart } from "headless-ui-components";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const CustomerCartView = () => {
  const { storeURL, localization } = useLocalization();
  const { cartDetails, isLoading } = useCartDetails();
  const { handleQuantityChange } = useCart();
  const breadcrumbItems = [
    { label: localization.general.home, href: `${storeURL}` },
    {
      label: localization.cart.cart,
      href: `${storeURL}${ROUTES.CART}`,
    },
  ];
  if (isLoading) return <CartPageSkeleton />;
  return (
    <>
      <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      <section className="">
        <div className="container container-small">
          <h1 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium pb-10 text-center">
            {localization.cart.shoppingCart}
          </h1>
          <div className="flex flex-wrap">
            <div className="flex-1">
              <CustomerCart
                cartDetails={cartDetails}
                defaultImage={DEFAULT_IMAGE_PATH}
                ImageComponent={Image}
                LinkComponent={Link}
                localization={{
                  productHeader: localization.cart.item,
                  priceHeader: localization.cart.price,
                  quantityHeader: localization.cart.quantity,
                  subtotalHeader: localization.cart.subtotal,
                }}
                handleQuantityChange={handleQuantityChange}
              />
              <div className="flex flex-wrap justify-between mt-5 max-[767px]:gap-y-2">
                <div className="max-[767px]:w-full">
                  <button
                    title={localization.general.continueShopping}
                    className="btn btn-primary uppercase bg-transparent w-full md:w-auto !px-6 border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
                  >
                    <i className="fa fa-chevron-left mr-2 text-sm"></i>
                    <span>{localization.general.continueShopping}</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-x-3 w-full md:w-auto max-[767px]:gap-y-2">
                  <button
                    title={localization.cart.clearShoppingCart}
                    className="w-full md:w-auto !px-6 text-nowrap btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
                  >
                    <span>{localization.cart.clearShoppingCart}</span>
                  </button>
                  <button
                    title={localization.cart.updateShoppingCart}
                    className="w-full md:w-auto !px-6 text-nowrap btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
                  >
                    <i className="fa fa-refresh mr-2 text-sm"></i>
                    <span>{localization.cart.updateShoppingCart}</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="w-full mt-5 xl:mt-0 xl:w-[440px] xl:ps-8">
              <div className="bg-lightbg p-5 rounded-lg">
                <h2 className="text-xl 2xl:text-3xl border-b mb-5 pb-5 font-medium">
                  Summary
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomerCartView;
