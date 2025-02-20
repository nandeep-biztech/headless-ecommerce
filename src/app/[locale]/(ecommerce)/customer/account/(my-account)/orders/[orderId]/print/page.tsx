import { getOrderDetails } from "@/actions/order";
import { ROUTES } from "@/constants/route";
import { redirect } from "next/navigation";
import { OrderAPI } from "headless-api-wrapper-types";
import { getLocaleDictionary } from "@/utils/dictionaries";
import PrintTrigger from "@/components/OrderDetail/PrintTrigger";
import {
  ItemsOrderedTab,
  OrderDetailHeader,
} from "headless-ui-components/OrderDetail";
import { formatDate } from "@/utils/helpers";
import Image from "next/image";

const PrintOrderDetailPage = async ({
  params: { orderId },
}: {
  params: { orderId: number };
}) => {
  const localization = await getLocaleDictionary();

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
      <OrderDetailHeader
        orderDetails={{
          status: response?.data.orderDetails.status,
          orderId: response?.data.orderDetails.orderId,
          entityId: response?.data.orderDetails.entityId,
          createdAt: formatDate(response?.data.orderDetails.createdAt),
        }}
        localization={{
          order: localization.orderDetails.order,
          status: localization.orderDetails.status,
          createdAt: localization.orderDetails.createdAt,
          reorder: localization.orderDetails.reorder,
          printOrder: localization.orderDetails.printOrder,
        }}
        ImageComponent={Image}
        isDisplayLogo={true}
        logoConfigurations={{
          url: "https://dev-headless-magento.printxpand.net/media/logo/default/Headless_logo.png",
          width: 200,
          height: 200,
          title: "Print Order Details",
          className: "Print Order Details",
        }}
      />
      <ItemsOrderedTab
        response={response}
        localization={{
          orderDetails: {
            productName: localization.orderDetails.productName,
            sku: localization.orderDetails.sku,
            price: localization.orderDetails.price,
            qty: localization.orderDetails.qty,
            ordered: localization.orderDetails.ordered,
            shipped: localization.orderDetails.shipped,
            refunded: localization.orderDetails.refunded,
            subtotal: localization.orderDetails.subtotal,
            exclTax: localization.orderDetails.exclTax,
            inclTax: localization.orderDetails.inclTax,
            shippingHandling: localization.orderDetails.shippingHandling,
            grandTotal: localization.orderDetails.grandTotal,
            tax: localization.orderDetails.tax,
            orderInformation: localization.orderDetails.orderInformation,
            shipping: localization.orderDetails.shipping,
            billing: localization.orderDetails.billing,
            address: localization.orderDetails.address,
            methodInformation: localization.orderDetails.methodInformation,
            payment: localization.orderDetails.payment,
          },
          cart: {
            discount: localization.cart.discount,
          },
        }}
      />
    </div>
  );
};

export default PrintOrderDetailPage;
