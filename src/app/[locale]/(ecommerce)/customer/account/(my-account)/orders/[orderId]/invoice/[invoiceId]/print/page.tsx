import { getOrderInvoice } from "@/actions/order";
import PrintTrigger from "@/components/OrderDetail/PrintTrigger";
import { ROUTES } from "@/constants/route";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { formatDate } from "@/utils/helpers";
import { OrderAPI } from "headless-api-wrapper-types";
import {
  InvoicesTab,
  OrderDetailHeader,
} from "headless-ui-components/OrderDetail";
import Image from "next/image";
import { redirect } from "next/navigation";

const PrintInvoicePage = async ({
  params: { invoiceId },
}: {
  params: { invoiceId: number };
}) => {
  const localization = await getLocaleDictionary();
  const response: OrderAPI.InvoicePrintResponse = await getOrderInvoice({
    invoiceId,
  });

  const orderDetails = response.data?.orderDetails;

  if (!orderDetails) {
    redirect(ROUTES.MYACCOUNT_ORDERS);
  }

  const invoiceResponse: OrderAPI.OrderInvoiceResponse = {
    ...response,
    data: {
      orderDetails: response.data?.orderDetails as OrderAPI.OrderDetails,
      billingAddress: response.data
        ?.billingAddress as OrderAPI.OrderAddressDetails,
      shippingAddress: response.data
        ?.shippingAddress as OrderAPI.OrderAddressDetails,
      invoices: response.data?.invoiceDetails
        ? [response.data.invoiceDetails]
        : [],
      shippingMethod: response.data?.shippingMethod ?? "",
      paymentMethod: response.data?.paymentMethod ?? "",
    },
  };

  return (
    <div className="container container-small py-4 md:py-[22px]">
      {Object.keys(orderDetails).length > 0 && <PrintTrigger />}
      <OrderDetailHeader
        orderDetails={{
          status: orderDetails.status,
          orderId: orderDetails.orderId,
          entityId: orderDetails.entityId,
          createdAt: formatDate(orderDetails.createdAt),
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
          title: "Print Order Invoice",
          className: "Print Order Invoice",
        }}
      />
      <InvoicesTab
        response={invoiceResponse}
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
            printAllInvoices: localization.orderDetails.printAllInvoices,
            printInvoice: localization.orderDetails.printInvoice,
            invoice: localization.orderDetails.invoice,
            qtyInvoiced: localization.orderDetails.qtyInvoiced,
          },
          cart: {
            discount: localization.cart.discount,
          },
        }}
        isDisplayActions={false}
      />
    </div>
  );
};

export default PrintInvoicePage;
