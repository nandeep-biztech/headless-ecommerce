import { Dictionary } from "@/app/dictionaries/types";
import { PRINTING_ROUTES } from "@/constants/route";
import { formatDate, generateRoute } from "@/utils/helpers";
import { OrderAPI } from "headless-api-wrapper-types";
import { Button } from "headless-ui-components/Utilities/Button";
import Image from "next/image";
import Link from "next/link";

const OrderDetailHeader = ({
  orderDetails,
  localization,
  isDisplayActions = true,
  isDisplayLogo = false,
}: {
  orderDetails: {
    status: OrderAPI.OrderDetails["status"];
    orderId: OrderAPI.OrderDetails["orderId"];
    entityId: OrderAPI.OrderDetails["entityId"];
    createdAt: OrderAPI.OrderDetails["createdAt"];
  };
  localization: Dictionary;
  isDisplayActions?: boolean;
  isDisplayLogo?: boolean;
}) => {
  return (
    <>
      {isDisplayLogo && (
        <div className="mb-6 flex justify-start">
          <Image
            src="https://dev-headless-magento.printxpand.net/media/logo/default/Headless_logo.png"
            width={176}
            height={48}
            alt="Ecommerce"
            title="Ecommerce"
            className="w-32 md:w-44 object-contain"
            priority
            fetchPriority="high"
          />
        </div>
      )}
      <div className="mb-6 flex items-start justify-between flex-wrap">
        <div className="flex flex-wrap items-center">
          <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">
            {localization.orderDetails.order} #{orderDetails.orderId}
          </h3>
          <p className="bg-green-600/15 text-green-600 rounded-md text-[12px] font-semibold px-1.5 py-1 ms-6 capitalize">
            {orderDetails.status}
          </p>
          <p className="lg:text-lg text-lightgray mt-4 w-full">
            {formatDate(orderDetails.createdAt, "DD MMM, YYYY")}
          </p>
        </div>
        {isDisplayActions && (
          <div className="flex items-center gap-x-5">
            <Button
              className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0"
              title={localization.orderDetails.reorder}
            >
              {localization.orderDetails.reorder}
            </Button>
            <Link
              href={generateRoute(PRINTING_ROUTES.PRINT_ORDER_DETAILS, {
                orderId: orderDetails.entityId,
              })}
              className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0"
              title={localization.orderDetails.printOrder}
              target="_blank"
            >
              {localization.orderDetails.printOrder}
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default OrderDetailHeader;
