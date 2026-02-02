"use client";

import { OrderAPI, ProductAPI } from "headless-api-wrapper-types";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Image from "next/image";
import { Table } from "headless-ui-components/Utilities/Table";
import React, { useState, useEffect, useRef } from "react";
import { getOrders, reOrder } from "@/actions/order";
import { useLocalization } from "@/contexts/LocalizationContext";
import {
  DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_TABLE,
  getStatusColor,
} from "@/constants";
import { OrderListSkeletonLoader } from "./OrderListSkeletonLoader";
import Link from "next/link";
import { generateRoute } from "@/utils/helpers";
import { ROUTES } from "@/constants/route";
import { getStartEndDate } from "./helper";
import { sanitizeInput } from "@/utils/trimSpaces";
import { MIN_SEARCH_LENGTH } from "@/constants/customer";
import { useScrollTop } from "@/hooks/useScrollTop";
import { useCartDetails } from "@/contexts/CartContext";


const useColumns = ({
  reOrder,
  reorderingOrders,
}: {
  reOrder: (orderId: string) => Promise<void>;
  reorderingOrders: Record<string, boolean>;
}) => {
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
    },
    {
      name: localization.customer.account.date,
      selector: (row: OrderAPI.Order) => row.date,
      cell: (row: OrderAPI.Order) => (
        <p className="flex items-center *:text-base *:text-nowrap w-full lg:w-auto">
          <span className="text-lightgray">{row.date}</span>
        </p>
      ),
    },
    {
      name: localization.customer.account.shipTo,
      selector: (row: OrderAPI.Order) => row.shipTo,
      cell: (row: OrderAPI.Order) => (
        <p className="flex items-center *:text-base *:text-nowrap w-full lg:w-auto">
          <span className="text-lightgray">{row.shipTo}</span>
        </p>
      ),
    },
    {
      name: localization.cart.orderTotal,
      selector: (row: OrderAPI.Order) => row.orderTotal,
      cell: (row: OrderAPI.Order) => (
        <p className="flex items-center *:text-base *:text-nowrap w-full lg:w-auto">
          <span className="text-lightgray">{row.orderTotal}</span>
        </p>
      ),
    },
    {
      name: localization.customer.account.status,
      selector: (row: OrderAPI.Order) => row.status,
      cell: (row: OrderAPI.Order) => (
        <p>
          <span
            className={`${getStatusColor(
              row.statusCode,
              row.status
            )} text-sm font-semibold rounded-full w-fit px-3 py-1 capitalize text-nowrap`}
          >
            {row.status}
          </span>
        </p>
      ),
    },
    {
      name: localization.customer.account.actions,
      cell: (row: OrderAPI.Order) => (
        <p className="flex items-center gap-x-3 *:text-base *:text-nowrap w-full lg:w-auto">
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

          {row.canReorder ? (
            <i
              className={`fa-solid fa-arrows-rotate text-lightgray cursor-pointer transition-all duration-300 ease-in 
              ${
                reorderingOrders[row.orderId]
                  ? "fa-spin text-gray-400 cursor-not-allowed"
                  : "hover:text-primary"
              }`}
              title={localization.orderDetails.reorder}
              onClick={() => reOrder(row.orderId)}
            ></i>
          ) : (
            ""
          )}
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
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [reorderingOrders, setReorderingOrders] = useState<
    Record<string, boolean>
  >({});
  const { localization, storeURL } = useLocalization();
  const { handleScrollToTop } = useScrollTop();
  const debouncedFetchOrdersRef = useRef<{
    (searchTerm: string): void;
    cancel(): void;
  } | null>(null); // Ref for the debounced function
  const { refetchCartDetails } = useCartDetails();

  const handleReOrder = async (orderId: string) => {
    setReorderingOrders((prev) => ({ ...prev, [orderId]: true }));
    try {
      const response = await reOrder(orderId);
      if (response?.status === "failure") {
        localStorage.setItem(
          "reOrderMessage",
          JSON.stringify(response.message)
        );
      }
      await refetchCartDetails().then(() => {
        window.location.href = `${storeURL}${ROUTES.CART}`;
      });
    } catch (error) {
      console.error("Error during reorder:", error);
    } finally {
      setReorderingOrders((prev) => {
        const updated = { ...prev };
        delete updated[orderId];
        return updated;
      });
    }
  };

  const columns = useColumns({
    reOrder: handleReOrder,
    reorderingOrders,
  });

  const fetchOrders = async (
    payload: Omit<OrderAPI.GetAccountOrderRequest, "storeId">,
    searchQuery?: string
  ) => {
    setIsLoading(true);
    const getOrderResponse = await getOrders({
      ...(searchQuery && { search: searchQuery }),
      ...payload,
    });
    setOrders(getOrderResponse.data?.orders ?? []);
    setPagination(
      getOrderResponse.data?.pagination ?? ({} as ProductAPI.Pagination)
    );
    setIsLoading(false);
  };

  useEffect(() => {
    // Only fetch orders if currentPage is valid and not the initial mount
    if (currentPage > 0) {
      fetchOrders(
        {
          pageNumber: currentPage,
          limit: rowsPerPage,
          ...(date && { filters: date }),
        },
        searchTerm
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, rowsPerPage, date, activeFilter]);

  const handlePageChange = (page: number) => {
    if (page === currentPage) return; // Prevent unnecessary updates if page hasn't changed
    setCurrentPage(page);
    handleScrollToTop("accountTop");
  };

  const handleChangeRowsPerPage = (limit: number) => {
    if (limit !== rowsPerPage) {
      setRowsPerPage(limit);
      setCurrentPage(1); // Reset to first page only if rowsPerPage changes
      handleScrollToTop("accountTop");
    }
  };

  const debouncedFetchOrders = async (searchTerm: string) => {
    // Initialize debounced function if not already created
    if (!debouncedFetchOrdersRef.current) {
      const _ = (await import("lodash")).default;
      debouncedFetchOrdersRef.current = _.debounce((searchTerm: string) => {
        const sanitizedQuery = sanitizeInput(searchTerm);

        if (
          sanitizedQuery.length < MIN_SEARCH_LENGTH &&
          sanitizedQuery.length > 0
        ) {
          return;
        }

        fetchOrders({
          pageNumber: 1,
          limit: rowsPerPage,
          ...(sanitizedQuery && { search: sanitizedQuery }),
          ...(date && { filters: date }),
        }).then(() => handleScrollToTop("accountTop"));
        setCurrentPage(1);
      }, 400);
    }

    debouncedFetchOrdersRef.current(searchTerm);
  };

  const handleSearch = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = event.target.value;
    if (newSearchTerm.startsWith(" ")) {
      return;
    }

    setSearchTerm(newSearchTerm);
    await debouncedFetchOrders(newSearchTerm);
  };

  const handleFilterSelect = (selectedFilter: string) => {
    // Handle "All" option - clear date filter
    if (selectedFilter === "ALL") {
      setDate(null);
      setActiveFilter(selectedFilter);
      setCurrentPage(1);
      return;
    }

    const dates = getStartEndDate(selectedFilter);
    if (!dates) return;

    setDate(dates);
    setActiveFilter(selectedFilter);
    setCurrentPage(1);
  };

  const FILTER_OPTIONS = {
    ALL: localization.customer.account.all,
    LAST_7_DAYS: localization.customer.account.last7Days,
    LAST_30_DAYS: localization.customer.account.last30Days,
    LAST_MONTH: localization.customer.account.lastMonth,
    LAST_3_MONTHS: localization.customer.account.last3Months,
    LAST_6_MONTHS: localization.customer.account.last6Months,
    LAST_1_YEAR: localization.customer.account.last1Year,
  };

  const handleEnterPress = (e: React.KeyboardEvent) => {
    const sanitizedQuery = sanitizeInput(searchTerm);
    if (e.key === "Enter" && sanitizedQuery.length >= MIN_SEARCH_LENGTH) {
      setSearchTerm(sanitizedQuery);
      fetchOrders({
        pageNumber: 1,
        limit: rowsPerPage,
        ...(searchTerm && { search: searchTerm }),
        ...(date && { filters: date }),
      }).then(() => handleScrollToTop("accountTop"));
    }
  };

  useEffect(() => {
    return () => {
      // Cancel any pending debounced calls
      if (debouncedFetchOrdersRef.current) {
        debouncedFetchOrdersRef.current.cancel();
      }
    };
  }, []);

  return (
    <div className="border rounded-lg p-4 lg:p-7 order-table">
      <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex items-center justify-between flex-wrap max-[767px]:relative">
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">
          {title}
        </h3>
        <div className="flex items-center justify-end w-full mt-2 md:mt-0 md:w-1/2">
          {isForListing ? (
            <>
              <div className="relative flex-1 w-full">
                <input
                  type="text"
                  name="search"
                  placeholder={localization.customer.account.search}
                  className="w-full h-11 rounded-full border border-black focus:border-primary outline-none pe-4 pl-11 py-2"
                  value={searchTerm}
                  onChange={handleSearch}
                  onKeyDown={handleEnterPress}
                  autoComplete="off"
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
                    maxHeight: "320px",
                    overflowY: "auto",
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
        {isLoading || orders === undefined ? (
          <OrderListSkeletonLoader isForListing={isForListing} />
        ) : (
          <Table<OrderAPI.Order>
            columns={columns}
            data={orders ?? []}
            paginationData={pagination ?? ({} as ProductAPI.Pagination)}
            paginationRowsPerPageOptions={
              DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_TABLE
            }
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
