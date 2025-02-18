import { Dictionary } from "@/app/dictionaries/types";
import { formatDate } from "@/utils/helpers";
import { OrderAPI } from "headless-api-wrapper-types";
import { Button } from "headless-ui-components/Utilities/Button";

const OrderDetailHeader = ({
  orderDetails,
  localization,
}: {
  orderDetails: OrderAPI.OrderDetails;
  localization: Dictionary;
}) => {
  return (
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
      <div className="flex items-center gap-x-5">
        <Button
          className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0"
          title={localization.orderDetails.reorder}
        >
          {localization.orderDetails.reorder}
        </Button>
        <Button
          className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0"
          title={localization.orderDetails.printOrder}
        >
          {localization.orderDetails.printOrder}
        </Button>
      </div>
    </div>
  );
};

export default OrderDetailHeader;
