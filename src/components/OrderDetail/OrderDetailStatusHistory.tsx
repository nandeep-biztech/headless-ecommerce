import { OrderAPI } from "headless-api-wrapper-types";
import { formatDate, generateUUID } from "@/utils/helpers";

const OrderDetailStatusHistory = ({
  histories,
}: {
  histories: OrderAPI.OrderDetails["statusHistories"];
}) => {
  return (
    <div className="p-5 border rounded-lg mb-6">
      <div className="text-lg font-semibold border-b pb-2 mb-3">
        About Your Order
      </div>
      {histories.map((history) => (
        <div className="mb-2 last:mb-0" key={generateUUID()}>
          <div className="text-gray-600 text-sm">
            {formatDate(history.createdAt, "DD MMM, YYYY hh:mm A")}
          </div>
          <div className="text-gray-800 font-medium">{history.comment}</div>
        </div>
      ))}
    </div>
  );
};

export default OrderDetailStatusHistory;
