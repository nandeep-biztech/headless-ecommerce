"use server";

import { OrderAPI } from "headless-api-wrapper-types";
import { createCustomerClientInstance } from "@/lib/apiClient";

export async function getOrderDetails({
  orderId,
}: OrderAPI.OrderId): Promise<OrderAPI.OrderedItemResponse> {
  try {
    const client = await createCustomerClientInstance();
    let response: OrderAPI.OrderedItemResponse =
      {} as OrderAPI.OrderedItemResponse;

    if (client) {
      response = await client
        .request("orderedItem")
        .params({ orderId })
        .execute();
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch order details:", error);
    return {} as OrderAPI.OrderedItemResponse;
  }
}

export async function getOrderInvoices({
  orderId,
}: OrderAPI.OrderId): Promise<OrderAPI.OrderInvoiceResponse> {
  try {
    const client = await createCustomerClientInstance();
    let response: OrderAPI.OrderInvoiceResponse =
      {} as OrderAPI.OrderInvoiceResponse;

    if (client) {
      response = await client
        .request("orderInvoice")
        .params({ orderId })
        .execute();
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch order invoices:", error);
    return {} as OrderAPI.OrderInvoiceResponse;
  }
}

export async function getOrderInvoice({
  invoiceId,
}: OrderAPI.InvoiceId): Promise<OrderAPI.InvoicePrintResponse> {
  try {
    const client = await createCustomerClientInstance();
    let response: OrderAPI.InvoicePrintResponse =
      {} as OrderAPI.InvoicePrintResponse;

    if (client) {
      response = await client
        .request("invoicePrint")
        .params({ invoiceId })
        .execute();
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch order invoice:", error);
    return {} as OrderAPI.InvoicePrintResponse;
  }
}

export async function getOrderShipments({
  orderId,
}: OrderAPI.OrderId): Promise<OrderAPI.OrderShipmentResponse> {
  try {
    const client = await createCustomerClientInstance();
    let response: OrderAPI.OrderShipmentResponse =
      {} as OrderAPI.OrderShipmentResponse;

    if (client) {
      response = await client
        .request("orderShipment")
        .params({ orderId })
        .execute();
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch order shipments:", error);
    return {} as OrderAPI.OrderShipmentResponse;
  }
}

export async function getOrderShipment({
  shipmentId,
}: OrderAPI.ShipmentPrintParams): Promise<OrderAPI.ShipmentDetailsResponse> {
  try {
    const client = await createCustomerClientInstance();
    let response: OrderAPI.ShipmentDetailsResponse =
      {} as OrderAPI.ShipmentDetailsResponse;

    if (client) {
      response = await client
        .request("shipmentPrint")
        .params({ shipmentId })
        .execute();
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch order shipment:", error);
    return {} as OrderAPI.ShipmentDetailsResponse;
  }
}

export async function getOrderRefunds({
  orderId,
}: OrderAPI.OrderId): Promise<OrderAPI.OrderRefundsResponse> {
  try {
    const client = await createCustomerClientInstance();
    let response: OrderAPI.OrderRefundsResponse =
      {} as OrderAPI.OrderRefundsResponse;

    if (client) {
      response = await client
        .request("orderRefunds")
        .params({ orderId })
        .execute();
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch order refunds:", error);
    return {} as OrderAPI.OrderRefundsResponse;
  }
}

export async function getOrderRefund({
  refundId,
}: OrderAPI.RefundPrintParams): Promise<OrderAPI.RefundPrintResponse> {
  try {
    const client = await createCustomerClientInstance();
    let response: OrderAPI.RefundPrintResponse =
      {} as OrderAPI.RefundPrintResponse;

    if (client) {
      response = await client
        .request("refundPrint")
        .params({ refundId })
        .execute();
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch order refund:", error);
    return {} as OrderAPI.RefundPrintResponse;
  }
}

export async function getOrders({
  pageNumber = 1,
  search,
  limit,
  filters,
}: Omit<
  OrderAPI.GetAccountOrderRequest,
  "storeId"
>): Promise<OrderAPI.GetAccountOrdersResponse> {
  try {
    const payload: Omit<OrderAPI.GetAccountOrderRequest, "storeId"> = {
      pageNumber,
      limit,
      ...(search && { search }),
      ...(filters && { filters }),
    };

    const client = await createCustomerClientInstance();
    let response: OrderAPI.GetAccountOrdersResponse =
      {} as OrderAPI.GetAccountOrdersResponse;

    if (client) {
      response = await client
        .request("getAccountOrders")
        .query(payload)
        .execute();
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch orders:", error);
    return {} as OrderAPI.GetAccountOrdersResponse;
  }
}

export async function reOrder(orderId: string): Promise<OrderAPI.ReorderResponse | null> {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      const response: OrderAPI.ReorderResponse = await (client)
        .request("reorder")
        .body({orderId})
        .execute();
        
        return response;
    }

    return null;

  } catch (error) {
    console.error("Failed to save address: ", error);
    throw error;
  }
}

export async function getRecentlyOrderedItems(): Promise<OrderAPI.GetRecentlyOrderedItemsResponse> {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      const response: OrderAPI.GetRecentlyOrderedItemsResponse = await client
        .request("getRecentlyOrderedItems")
        .execute();
      return response;
    }
    return {} as OrderAPI.GetRecentlyOrderedItemsResponse;
  } catch (error) {
    console.error("Failed to fetch recently ordered items:", error);
    return {} as OrderAPI.GetRecentlyOrderedItemsResponse;
  }
}