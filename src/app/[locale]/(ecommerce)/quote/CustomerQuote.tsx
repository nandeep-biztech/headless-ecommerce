import { QuoteAPI } from "headless-api-wrapper-types";
import {
  CartItemAttributes,
  CartItemCounter,
  CartItemCustomOptions,
  CartItemHeader,
  CartItemImage,
  CartItemPrice,
} from "headless-ui-components/Cart";
import { Button } from "headless-ui-components/Utilities/Button";

interface CustomerQuoteProps {
  quoteDetails: QuoteAPI.QuoteListResult;
  localization: {
    productHeader: string;
    priceHeader: string;
    quantityHeader: string;
    subtotalHeader: string;
    edit: string;
    delete: string;
  };
  defaultImage: string;
  ImageComponent: React.ComponentType<unknown>;
  LinkComponent: React.ComponentType<unknown>;
  handleQuantityChange: (item: QuoteAPI.QuoteItem, qty: number) => void;
  handleItemAction: (item: QuoteAPI.QuoteItem, actionType: string) => void;
  tableClassName?: string;
  tableHeaderClassName?: string;
  tableHeaderRowClassName?: string;
  tableBodyClassName?: string;
  tableBodyRowClassName?: string;
  displayImage?: boolean;
  displayAttributes?: boolean;
  displayCustomOptions?: boolean;
  disabledItemContainerClassName?: string;
  itemsBeingUpdated?: number[];
  isItemRemoving?: boolean;
  storeURL?: string;
  displayPrice: number;
}

const CustomerQuote = ({
  quoteDetails,
  localization,
  defaultImage,
  ImageComponent,
  LinkComponent,
  handleQuantityChange,
  handleItemAction,
  tableClassName = "table-auto w-full",
  tableHeaderClassName = "max-[1023px]:hidden",
  tableHeaderRowClassName = "",
  tableBodyClassName = "max-[1023px]:flex max-[1023px]:flex-wrap",
  tableBodyRowClassName = "w-full md:w-1/2 lg:w-auto max-[1023px]:flex max-[1023px]:flex-col relative max-[1023px]:pb-14 max-[1023px]:mb-7 border-b max-[767px]:last:mb-0",
  displayImage = true,
  displayAttributes = true,
  displayCustomOptions = true,
  disabledItemContainerClassName = "opacity-50 pointer-events-none cursor-not-allowed",
  isItemRemoving,
  itemsBeingUpdated,
  storeURL,
  displayPrice,
}: CustomerQuoteProps) => {
  const { productHeader, priceHeader, quantityHeader, subtotalHeader } =
    localization;
  return (
    <table className={tableClassName}>
      <thead className={tableHeaderClassName}>
        <tr className={tableHeaderRowClassName}>
          <CartItemHeader
            headerTitle={productHeader}
            className="w-1/2 border-b-[3px] py-2 leading-7 lg:pe-2"
          />
          <CartItemHeader headerTitle={priceHeader} />
          <CartItemHeader headerTitle={quantityHeader} />
          <CartItemHeader
            headerTitle={subtotalHeader}
            className="border-b-[3px] py-2 leading-7 lg:ps-2"
          />
        </tr>
      </thead>
      <tbody className={tableBodyClassName}>
        {quoteDetails.items.map((item) => {
          const isRemoving =
            isItemRemoving && itemsBeingUpdated?.includes(item.itemId);
          return (
            <tr
              className={`${tableBodyRowClassName} ${
                isRemoving ? disabledItemContainerClassName : ""
              }`}
              key={item.itemId}
            >
              <td className="lg:w-1/2 lg:py-7 lg:border-b lg:pe-2">
                <div className="flex flex-wrap items-start ">
                  {displayImage && (
                    <LinkComponent
                      href={`${storeURL}/${item.urlKey}`}
                      className="block w-full lg:w-[120px] md:mr-3"
                      title={item.name}
                    >
                      <CartItemImage
                        ImageComponent={ImageComponent}
                        item={item}
                        defaultImage={defaultImage}
                      />
                    </LinkComponent>
                  )}
                  <div className="lg:flex-1 flex flex-col justify-between h-full mt-4 lg:mt-0">
                    <div>
                      <LinkComponent
                        href={`${storeURL}/${item.urlKey}`}
                        className="title line-clamp-1 text-lg xl:text-xl mb-1 w-fit"
                        title={item.name}
                      >
                        {item.name}
                      </LinkComponent>
                      {displayAttributes && item.attributes && (
                        <CartItemAttributes attributes={item.attributes} />
                      )}
                      {displayCustomOptions && item.options && (
                        <CartItemCustomOptions options={item.options} />
                      )}
                    </div>
                    <div className="flex flex-wrap gap-x-5 absolute bottom-6 lg:relative lg:bottom-auto">
                      <Button
                        title={localization.delete}
                        className="*:text-primary flex items-center gap-x-1.5 group"
                        onClick={() => {
                          handleItemAction(item, "delete");
                        }}
                      >
                        <i className="fa-solid fa-trash-can text-sm mt-px"></i>
                        <span className="underline underline-offset-2 font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                          {localization.delete}
                        </span>
                      </Button>
                    </div>
                  </div>
                </div>
              </td>
              <td className="lg:py-7 lg:border-b lg:px-2">
                <CartItemPrice
                  priceTitle={priceHeader}
                  price={item.price}
                  displayPrice={displayPrice}
                />
              </td>
              <td className="lg:py-7 lg:border-b lg:px-2">
                <CartItemCounter
                  quantity={item.qty}
                  onQuantityChange={(qty) => handleQuantityChange(item, qty)}
                  isUpdating={isRemoving}
                />
              </td>
              <td className="lg:py-7 lg:border-b lg:ps-2">
                <CartItemPrice
                  priceTitle={subtotalHeader}
                  price={item.rowTotal}
                  displayPrice={displayPrice}
                />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default CustomerQuote;
