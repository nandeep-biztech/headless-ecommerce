"use client";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { Breadcrumb, TaxOptions } from "headless-ui-components/Utilities";
import Link from "next/link";
import React from "react";
import QuotePageSkeleton from "./QuotePageSkeleton";
import { useQuoteDetails } from "@/contexts/QuoteContext";
import EmptyCart from "../cart/EmptyCart";
import { useRouter } from "next/navigation";
import CustomerQuote from "./CustomerQuote";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import Image from "next/image";
import { useQuote } from "@/hooks/useQuote";
import { QuoteAPI } from "headless-api-wrapper-types";

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const CustomerQuoteView = () => {
  const router = useRouter();
  const { storeURL, localization } = useLocalization();
  const { isLoading, quoteDetails } = useQuoteDetails();
  const {
    handleQuantityChange,
    removeItemFromQuote,
    itemsBeingUpdated,
    isItemRemoving,
  } = useQuote();
  const breadcrumbItems = [
    { label: localization.general.home, href: `${storeURL}` },
    {
      label: localization.quote.quote,
      href: `${storeURL}${ROUTES.QUOTE}`,
    },
  ];
  const handleContinueShopping = () => {
    router.push(`${storeURL}${ROUTES.HOME}`);
  };

  const handleCartItemAction = async (
    item: QuoteAPI.QuoteItem,
    actionType: string
  ) => {
    switch (actionType) {
      case "delete":
        await removeItemFromQuote(item.itemId);
        break;
      default:
        console.warn("Unknown action type:", actionType);
    }
  };

  const hasItems = quoteDetails?.items?.length > 0;
  return (
    <>
      <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      <section className="mb-10">
        <div className="container">
          <h1 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium pb-10 text-center">
            {localization.quote.quoteCart}
          </h1>
          {isLoading && <QuotePageSkeleton />}
          {!isLoading && !hasItems && (
            <EmptyCart
              handleContinueShopping={handleContinueShopping}
              emptyMessage={localization.quote.emptyQuote}
            />
          )}
          {!isLoading && hasItems && (
            <div className="flex flex-wrap">
              <div className="flex-1">
                <CustomerQuote
                  quoteDetails={quoteDetails}
                  defaultImage={DEFAULT_IMAGE_PATH}
                  ImageComponent={Image}
                  LinkComponent={Link}
                  localization={{
                    productHeader: localization.cart.item,
                    priceHeader: localization.cart.price,
                    quantityHeader: localization.cart.quantity,
                    subtotalHeader: localization.cart.subtotal,
                    edit: localization.cart.edit,
                    delete: localization.cart.delete,
                  }}
                  handleQuantityChange={handleQuantityChange}
                  handleItemAction={handleCartItemAction}
                  itemsBeingUpdated={itemsBeingUpdated}
                  isItemRemoving={isItemRemoving}
                  storeURL={storeURL}
                  displayPrice={TaxOptions.EXCLUDING_TAX}
                />
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default CustomerQuoteView;
