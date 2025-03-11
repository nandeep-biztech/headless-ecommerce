import { getOrderInvoice } from "@/actions/order";
import { getOrderDetailTaxSettings } from "@/actions/settings";
import PrintAllItems from "@/components/OrderDetail/PrintAllItems";
import PrintTrigger from "@/components/OrderDetail/PrintTrigger";
import { ORDER_DETAIL_TABS } from "@/constants";
import { ROUTES } from "@/constants/route";
import { getLocaleDictionary } from "@/utils/dictionaries";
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
  
  const localization = await getLocaleDictionary();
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

  const taxSettings = await getOrderDetailTaxSettings();

  return (
    <div className="container container-small py-4 md:py-[22px]">
      {Object.keys(orderDetails).length > 0 && <PrintTrigger />}
      <PrintAllItems
        response={invoiceResponse}
        tab={ORDER_DETAIL_TABS.INVOICES}
        taxSettings={taxSettings}
        printPDFTitle={`${localization.orderDetails.invoice} #${response.data?.invoiceDetails.invoiceId}`}
      />
    </div>
  );
};

export default PrintInvoicePage;
