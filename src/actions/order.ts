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
