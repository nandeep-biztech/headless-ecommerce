import { getOrderInvoice } from "@/actions/order";
import PrintAllInvoices from "@/components/OrderDetail/PrintAllInvoices";
import PrintTrigger from "@/components/OrderDetail/PrintTrigger";
import { ROUTES } from "@/constants/route";
import { OrderAPI } from "headless-api-wrapper-types";
import { redirect } from "next/navigation";

const PrintInvoicePage = async ({
  params: { invoiceId },
}: {
  params: { invoiceId: number };
}) => {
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
      <PrintAllInvoices response={invoiceResponse} />
    </div>
  );
};

export default PrintInvoicePage;
