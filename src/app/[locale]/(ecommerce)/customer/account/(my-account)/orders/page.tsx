"use client";

import React, { useState } from "react";
import OrdersListing from "@/components/Order/OrdersListing";
import { getStartEndDate } from "@/components/Order/helper";
import { useLocalization } from "@/contexts/LocalizationContext";
import { DEFAULT_ROWS_PER_PAGE_FOR_TABLE } from "@/constants";
import { useSEODetails } from "@/hooks/useSEODetails";

const MyAccountOrders = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(
    DEFAULT_ROWS_PER_PAGE_FOR_TABLE
  );
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<string | null>(
    "LAST_30_DAYS"
  );
  const [date, setDate] = useState<{
    startDate: string;
    endDate: string;
  } | null>(activeFilter ? getStartEndDate(activeFilter) : null);
  const { localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  setSEODetails({
    metaTitle: localization.customer.account.orders,
    metaDescription: localization.customer.account.orders,
    metaKeywords: localization.customer.account.orders,
  });

  return (
    <OrdersListing
      currentPage={currentPage}
      rowsPerPage={rowsPerPage}
      title={localization.customer.account.orders}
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
