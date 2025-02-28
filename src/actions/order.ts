"use server";

import { getCookie } from "@/utils/cookies";
import { OrderAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";

export async function getOrderDetails({
  orderId,
}: OrderAPI.OrderId): Promise<OrderAPI.OrderedItemResponse> {
  try {
    const payload: Omit<OrderAPI.OrderedItemRequest, "storeId"> = {
      currencyCode: getCookie("CURRENT_CURRENCY") ?? "",
      includeOrderDetails: 1,
    };

    const response: OrderAPI.OrderedItemResponse = await (await client())
      .request("orderedItem")
      .params({ orderId })
      .query(payload)
      .execute();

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
    const payload: Omit<OrderAPI.OrderInvoiceRequest, "storeId"> = {
      currencyCode: getCookie("CURRENT_CURRENCY") ?? "",
      includeOrderDetails: 1,
    };

    const response: OrderAPI.OrderInvoiceResponse = await (await client())
      .request("orderInvoice")
      .params({ orderId })
      .query(payload)
      .execute();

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
    const payload: Omit<OrderAPI.InvoicePrintRequest, "storeId"> = {
      currencyCode: getCookie("CURRENT_CURRENCY") ?? "",
      includeOrderDetails: 1,
    };

    const response: OrderAPI.InvoicePrintResponse = await (await client())
      .request("invoicePrint")
      .params({ invoiceId })
      .query(payload)
      .execute();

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
    const payload: Omit<OrderAPI.OrderShipmentRequest, "storeId"> = {
      currencyCode: getCookie("CURRENT_CURRENCY") ?? "",
      includeOrderDetails: 1,
    };

    const response: OrderAPI.OrderShipmentResponse = await (await client())
      .request("orderShipment")
      .params({ orderId })
      .query(payload)
      .execute();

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
    const payload: Omit<OrderAPI.ShipmentPrintRequest, "storeId"> = {
      currencyCode: getCookie("CURRENT_CURRENCY") ?? "",
      includeOrderDetails: 1,
    };

    const response: OrderAPI.ShipmentDetailsResponse = await (await client())
      .request("shipmentPrint")
      .params({ shipmentId })
      .query(payload)
      .execute();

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
    const payload: Omit<OrderAPI.OrderRefundsRequest, "storeId"> = {
      currencyCode: getCookie("CURRENT_CURRENCY") ?? "",
      includeOrderDetails: 1,
    };

    const response: OrderAPI.OrderRefundsResponse = await (await client())
      .request("orderRefunds")
      .params({ orderId })
      .query(payload)
      .execute();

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
    const payload: Omit<OrderAPI.RefundPrintRequest, "storeId"> = {
      currencyCode: getCookie("CURRENT_CURRENCY") ?? "",
      includeOrderDetails: 1,
    };

    const response: OrderAPI.RefundPrintResponse = await (await client())
      .request("shipmentPrint")
      .params({ refundId })
      .query(payload)
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to fetch order refund:", error);
    return {} as OrderAPI.RefundPrintResponse;
  }
}

export async function getOrders({
  pageNumber = 1,
  search,
}: Omit<
  OrderAPI.GetAccountOrderRequest,
  "storeId"
>): Promise<OrderAPI.GetAccountOrdersResponse> {
  try {
    const payload: Omit<OrderAPI.GetAccountOrderRequest, "storeId"> = {
      pageNumber,
      ...(search && { search }),
    };

    const response: OrderAPI.GetAccountOrdersResponse = await (await client())
      .request("getAccountOrders")
      .query(payload)
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to fetch orders:", error);
    return {} as OrderAPI.GetAccountOrdersResponse;
  }
}

export async function reOrder(orderId: string): Promise<OrderAPI.ReorderResponse | null> {
  try {
    const response: OrderAPI.ReorderResponse = await (await client())
      .request("reorder")
      .body({orderId})
      .execute();

    return response;

  } catch (error) {
    console.error("Failed to save address: ", error);
    throw error;
  }
}