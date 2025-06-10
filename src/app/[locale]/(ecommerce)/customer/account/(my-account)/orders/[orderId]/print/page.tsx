import { getOrderDetails } from "@/actions/order";
import { ROUTES } from "@/constants/route";
import { redirect } from "next/navigation";
import { OrderAPI } from "headless-api-wrapper-types";
import PrintTrigger from "@/components/OrderDetail/PrintTrigger";
import PrintOrderDetails from "@/components/OrderDetail/PrintOrderDetails";

const PrintOrderDetailPage = async (
  props: {
    params: Promise<{ orderId: number }>;
  }
) => {
  const params = await props.params;

  const {
    orderId
  } = params;

  const response: OrderAPI.OrderedItemResponse = await getOrderDetails({
    orderId,
  });

  if (!response.data) {
    redirect(ROUTES.MYACCOUNT_ORDERS);
  }

  const { orderDetails } = response.data;

  return (
    <div className="container container-small py-4 md:py-[22px]">
      {Object.keys(orderDetails).length > 0 && <PrintTrigger />}
      {/* This will trigger print on page load */}
      <PrintOrderDetails response={response} />
    </div>
  );
};

export default PrintOrderDetailPage;
