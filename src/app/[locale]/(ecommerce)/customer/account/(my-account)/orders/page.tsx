"use client";

import React, { useState } from "react";
import OrdersListing from "@/components/Order/OrdersListing";
import { getStartEndDate } from "@/components/Order/helper";

const MyAccountOrders = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<string | null>(
    "LAST_30_DAYS"
  );
  const [date, setDate] = useState<{
    startDate: string;
    endDate: string;
  } | null>(activeFilter ? getStartEndDate(activeFilter) : null);

  return (
    <OrdersListing
      currentPage={currentPage}
      rowsPerPage={rowsPerPage}
      searchTerm={searchTerm}
      date={date}
      activeFilter={activeFilter}
      setCurrentPage={setCurrentPage}
      setRowsPerPage={setRowsPerPage}
      setSearchTerm={setSearchTerm}
      setDate={setDate}
      setActiveFilter={setActiveFilter}
    />
  );
};

export default MyAccountOrders;
