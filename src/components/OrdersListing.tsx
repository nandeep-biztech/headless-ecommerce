"use client";

import { OrderAPI, ProductAPI } from "headless-api-wrapper-types";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Image from "next/image";
import { Table } from "headless-ui-components/Utilities/Table";
import React, { useState, useEffect } from "react";
import { getOrders } from "@/actions/order";
import { useLocalization } from "@/contexts/LocalizationContext";
import { DEFAULT_PAGINATION, FILTER_OPTIONS } from "@/constants";

const useColumns = () => {
  const { localization } = useLocalization();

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
        <p className="bg-green-600 text-sm font-semibold rounded-full text-white w-fit px-3 py-1 capitalize">
          {row.status}
        </p>
      ),
      sortable: true,
      center: true,
    },
    {
      name: localization.customer.account.actions,
      cell: () => (
        <p className="flex items-center gap-x-2 *:text-base *:text-nowrap w-full lg:w-auto">
          <i
            className="fa-regular fa-eye text-lightgray cursor-pointer hover:text-primary transition-all duration-300 ease-in"
            title={localization.customer.account.view}
          ></i>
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

const SkeletonLoader = () => {
  const rows = Array.from({ length: 5 });

  return (
    <div className="animate-pulse">
      <div className="grid grid-cols-6 gap-4">
        <div className="col-span-1 bg-gray-200 h-12 rounded"></div>
        <div className="col-span-1 bg-gray-200 h-12 rounded"></div>
        <div className="col-span-1 bg-gray-200 h-12 rounded"></div>
        <div className="col-span-1 bg-gray-200 h-12 rounded"></div>
        <div className="col-span-1 bg-gray-200 h-12 rounded"></div>
        <div className="col-span-1 bg-gray-200 h-12 rounded"></div>
      </div>
      {rows.map((_, index) => (
        <div className="grid grid-cols-6 gap-4 mt-4" key={index}>
          <div className="col-span-1 bg-gray-200 h-12 rounded"></div>
          <div className="col-span-1 bg-gray-200 h-12 rounded"></div>
          <div className="col-span-1 bg-gray-200 h-12 rounded"></div>
          <div className="col-span-1 bg-gray-200 h-12 rounded"></div>
          <div className="col-span-1 bg-gray-200 h-12 rounded"></div>
          <div className="col-span-1 bg-gray-200 h-12 rounded"></div>
        </div>
      ))}
    </div>
  );
};

const OrdersListing = ({
  initialOrders,
  initialPagination,
}: {
  initialOrders: OrderAPI.Order[];
  initialPagination: ProductAPI.Pagination;
}) => {
  const [orders, setOrders] = useState<OrderAPI.Order[]>(initialOrders);
  const [pagination, setPagination] =
    useState<ProductAPI.Pagination>(initialPagination);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [filter, setFilter] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { localization } = useLocalization();
  const columns = useColumns();

  useEffect(() => {
    const fetchOrders = async () => {
      setIsLoading(true);
      const getOrderResponse = await getOrders({
        pageNumber: currentPage,
        search: searchTerm,
      });
      setOrders(getOrderResponse.data?.orders ?? []);
      setPagination(
        getOrderResponse.data?.pagination ?? ({} as ProductAPI.Pagination)
      );
      setIsLoading(false);
    };

    fetchOrders();
  }, [currentPage, rowsPerPage, searchTerm, filter]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleChangeRowsPerPage = (limit: number) => {
    setRowsPerPage(limit);
    setCurrentPage(1); // Reset to first page on rows per page change
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1); // Reset to first page on search term change
  };

  const handleFilterSelect = (selectedFilter: string) => {
    setFilter(selectedFilter);
    setCurrentPage(1); // Reset to first page on filter change
  };

  return (
    <div className="border rounded-lg p-4 lg:p-7 order-table">
      <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex items-center justify-between flex-wrap max-[767px]:relative">
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">
          {localization.customer.account.orders}
        </h3>
        <div className="flex items-center justify-end w-full mt-2 md:mt-0 md:w-1/2">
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
            <DropdownMenu.Trigger className="select-dropdown border-none pe-0">
              <button
                title={localization.products.filter}
                className="btn btn-primary uppercase bg-transparent !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08] flex items-center"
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
              {FILTER_OPTIONS.map((option) => (
                <DropdownMenu.Item
                  key={option}
                  className="select-dropdown-item"
                  onSelect={() => handleFilterSelect(option)}
                >
                  {option}
                </DropdownMenu.Item>
              ))}
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </div>
      </div>
      <div>
        {isLoading ? (
          <SkeletonLoader />
        ) : (
          <Table<OrderAPI.Order>
            columns={columns}
            data={orders}
            paginationData={pagination}
            paginationRowsPerPageOptions={DEFAULT_PAGINATION}
            customPagination={false}
            currentPage={currentPage}
            localization={{
              prevLabel: localization.pagination.prevLabel,
              nextLabel: localization.pagination.nextLabel,
            }}
            handlePageChange={handlePageChange}
            handleChangeRowsPerPage={handleChangeRowsPerPage}
          />
        )}
      </div>
    </div>
  );
};

export default OrdersListing;
