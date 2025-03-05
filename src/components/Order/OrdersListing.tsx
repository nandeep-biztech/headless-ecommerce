"use client";

import { OrderAPI, ProductAPI } from "headless-api-wrapper-types";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Image from "next/image";
import { Table } from "headless-ui-components/Utilities/Table";
import React, { useState, useEffect } from "react";
import { getOrders } from "@/actions/order";
import { useLocalization } from "@/contexts/LocalizationContext";
import { DEFAULT_PAGINATION, STATUS_COLORS } from "@/constants";
import { OrderListSkeletonLoader } from "./OrderListSkeletonLoader";
import Link from "next/link";
import { generateRoute } from "@/utils/helpers";
import { ROUTES } from "@/constants/route";
import { getStartEndDate } from "./helper";

const useColumns = () => {
  const { localization, storeURL } = useLocalization();

  return [
    {
      name: localization.orderDetails.order,
      selector: (row: OrderAPI.Order) => row.orderId,
      cell: (row: OrderAPI.Order) => (
        <p className="flex items-center *:text-base *:text-nowrap w-full lg:w-auto">
          <span className="text-lightgray">{row.orderId}</span>
        </p>
      ),
      sortable: true,
    },
    {
      name: localization.customer.account.date,
      selector: (row: OrderAPI.Order) => row.date,
      cell: (row: OrderAPI.Order) => (
        <p className="flex items-center *:text-base *:text-nowrap w-full lg:w-auto">
          <span className="text-lightgray">{row.date}</span>
        </p>
      ),
      sortable: true,
    },
    {
      name: localization.customer.account.shipTo,
      selector: (row: OrderAPI.Order) => row.shipTo,
      cell: (row: OrderAPI.Order) => (
        <p className="flex items-center *:text-base *:text-nowrap w-full lg:w-auto">
          <span className="text-lightgray">{row.shipTo}</span>
        </p>
      ),
      sortable: true,
    },
    {
      name: localization.cart.orderTotal,
      selector: (row: OrderAPI.Order) => row.orderTotal,
      cell: (row: OrderAPI.Order) => (
        <p className="flex items-center *:text-base *:text-nowrap w-full lg:w-auto">
          <span className="text-lightgray">{row.orderTotal}</span>
        </p>
      ),
      sortable: true,
    },
    {
      name: localization.customer.account.status,
      selector: (row: OrderAPI.Order) => row.status,
      cell: (row: OrderAPI.Order) => (
        <p
          className={`${
            STATUS_COLORS[
              (
                row.statusCode ?? row.status
              ).toLowerCase() as keyof typeof STATUS_COLORS
            ]
          } text-sm font-semibold rounded-full w-fit px-3 py-1 capitalize`}
        >
          {row.status}
        </p>
      ),
      sortable: true,
    },
    {
      name: localization.customer.account.actions,
      cell: (row: OrderAPI.Order) => (
        <p className="flex items-center gap-x-2 *:text-base *:text-nowrap w-full lg:w-auto">
          <Link
            href={`${storeURL}/${generateRoute(ROUTES.MYACCOUNT_ORDER_DETAILS, {
              orderId: row.entityId,
            })}`}
          >
            <i
              className="fa-regular fa-eye text-lightgray cursor-pointer hover:text-primary transition-all duration-300 ease-in"
              title={localization.customer.account.view}
            ></i>
          </Link>
          <i
            className="fa-solid fa-arrows-rotate text-lightgray cursor-pointer hover:text-primary transition-all duration-300 ease-in"
            title={localization.orderDetails.reorder}
          ></i>
        </p>
      ),
      center: true,
    },
  ];
};

interface OrdersListingProps {
  currentPage: number;
  rowsPerPage: number;
  title: string;
  isForListing?: boolean;
  searchTerm: string;
  date: { startDate: string; endDate: string } | null;
  activeFilter: string | null;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  setRowsPerPage: React.Dispatch<React.SetStateAction<number>>;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  setDate: React.Dispatch<
    React.SetStateAction<{ startDate: string; endDate: string } | null>
  >;
  setActiveFilter: React.Dispatch<React.SetStateAction<string | null>>;
}

const OrdersListing = ({
  currentPage,
  rowsPerPage,
  title,
  isForListing = true,
  searchTerm,
  date,
  activeFilter,
  setCurrentPage,
  setRowsPerPage,
  setSearchTerm,
  setDate,
  setActiveFilter,
}: OrdersListingProps) => {
  const [orders, setOrders] = useState<OrderAPI.Order[]>();
  const [pagination, setPagination] = useState<ProductAPI.Pagination>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { localization } = useLocalization();
  const columns = useColumns();

  useEffect(() => {
    const fetchOrders = async () => {
      setIsLoading(true);
      const getOrderResponse = await getOrders({
        pageNumber: currentPage,
        limit: rowsPerPage,
        ...(searchTerm && { search: searchTerm }),
        ...(date && { filters: date }),
      });
      setOrders(getOrderResponse.data?.orders ?? []);
      setPagination(
        getOrderResponse.data?.pagination ?? ({} as ProductAPI.Pagination)
      );
      setIsLoading(false);
    };

    fetchOrders();
  }, [currentPage, rowsPerPage, searchTerm, date]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleChangeRowsPerPage = (limit: number) => {
    if (limit !== rowsPerPage) {
      setRowsPerPage(limit);
      setCurrentPage(1); // Reset to first page only if rowsPerPage changes
    }
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = event.target.value;
    if (newSearchTerm !== searchTerm) {
      setSearchTerm(newSearchTerm);
      setCurrentPage(1); // Reset to first page only if searchTerm changes
    }
  };

  const handleFilterSelect = (selectedFilter: string) => {
    const dates = getStartEndDate(selectedFilter);
    if (!dates) return;

    setDate(dates);
    setActiveFilter(selectedFilter);
    setCurrentPage(1);
  };

  const FILTER_OPTIONS = {
    LAST_7_DAYS: localization.customer.account.last7Days,
    LAST_30_DAYS: localization.customer.account.last30Days,
    LAST_MONTH: localization.customer.account.lastMonth,
    LAST_3_MONTHS: localization.customer.account.last3Months,
    LAST_6_MONTHS: localization.customer.account.last6Months,
    LAST_1_YEAR: localization.customer.account.last1Year,
  };

  return (
    <div className="border rounded-lg p-4 lg:p-7 order-table">
      <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex items-center justify-between flex-wrap max-[767px]:relative">
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">{title}</h3>
        <div className="flex items-center justify-end w-full mt-2 md:mt-0 md:w-1/2">
          { isForListing ? (
            <>
              <div className="relative flex-1 w-full">
                <input
                  type="text"
                  name="search"
                  placeholder={localization.customer.account.search}
                  className="w-full h-11 rounded-full border border-black focus:border-primary outline-none pe-4 pl-11 py-2"
                  value={searchTerm}
                  onChange={handleSearch}
                />
                <i className="fas fa-search absolute top-4 left-5 text-primary"></i>
              </div>
              <DropdownMenu.Root modal={false}>
                <DropdownMenu.Trigger className="select-dropdown border-none pe-0 overflow-visible relative">
                  {!isLoading && activeFilter && (
                    <span
                      id="filter-indicator"
                      className="w-[15px] h-[15px] bg-[#775397] rounded-full absolute top-[-4px] end-[2px] shadow-lg border border-white z-[10]"
                    ></span>
                  )}
                  <button
                    title={localization.products.filter}
                    className="btn btn-primary uppercase bg-transparent !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08] flex items-center relative"
                  >
                    <Image
                      className="me-2"
                      src="/images/icons/hamburger-icon.svg"
                      title={localization.products.filter}
                      alt={localization.products.filter}
                      width="18"
                      height="14"
                    />
                    <span>{localization.products.filter}</span>
                  </button>
                </DropdownMenu.Trigger>

                <DropdownMenu.Content
                  className="select-dropdown-content z-[9999] relative w-full bg-white p-1 rounded-md"
                  align="center"
                  sideOffset={2}
                  style={{
                    minWidth: "var(--radix-popper-anchor-width)",
                  }}
                >
                  {Object.entries(FILTER_OPTIONS).map(([key, label]) => (
                    <DropdownMenu.Item
                      key={key}
                      className="select-dropdown-item px-2 py-1 rounded-md transition-colors"
                      style={{
                        backgroundColor:
                          activeFilter === key ? "rgb(107 114 128 / 1)" : "",
                        color: activeFilter === key ? "white" : "", // Corrected color value
                      }}
                      onClick={() => handleFilterSelect(key)}
                    >
                      {label}
                    </DropdownMenu.Item>
                  ))}
                </DropdownMenu.Content>
              </DropdownMenu.Root>
            </>
          ) : (
            <Link
            className="text-sm md:text-base text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0"
              href={ROUTES.MYACCOUNT_ORDERS}
            >
              {localization.general.viewAll}
            </Link>
          )}
        </div>
      </div>
      <div>
        {isLoading ? (
          <OrderListSkeletonLoader
            isForListing={isForListing}
          />
        ) : (
          <Table<OrderAPI.Order>
            columns={columns}
            data={orders ?? []}
            paginationData={pagination ?? ({} as ProductAPI.Pagination)}
            paginationRowsPerPageOptions={DEFAULT_PAGINATION}
            customPagination={false}
            currentPage={currentPage}
            paginationServer={isForListing}
            localization={{
              prevLabel: localization.pagination.prevLabel,
              nextLabel: localization.pagination.nextLabel,
            }}
            handlePageChange={handlePageChange}
            handleChangeRowsPerPage={handleChangeRowsPerPage}
            paginationPerPage={rowsPerPage}
          />
        )}
      </div>
    </div>
  );
};

export default OrdersListing;
