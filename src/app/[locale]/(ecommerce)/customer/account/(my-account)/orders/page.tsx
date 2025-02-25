import { getOrders } from "@/actions/order";
import OrdersListing from "@/components/OrdersListing";
import { ProductAPI } from "headless-api-wrapper-types";
import React from "react";

const MyAccountOrders = async () => {
  const getOrderResponse = await getOrders({ pageNumber: 1, search: "" });
  const orders = getOrderResponse.data?.orders;
  const pagination = getOrderResponse.data?.pagination;

  return (
    <OrdersListing
      initialOrders={orders ?? []}
      initialPagination={pagination ?? ({} as ProductAPI.Pagination)}
    />
  );
};

export default MyAccountOrders;
