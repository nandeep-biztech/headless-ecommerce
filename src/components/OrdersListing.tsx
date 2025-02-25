"use client";

import { OrderAPI, ProductAPI } from "headless-api-wrapper-types";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Image from "next/image";
import { Table } from "headless-ui-components/Utilities/Table";

const columns = [
  {
    name: "Order",
    selector: (row: OrderAPI.Order) => row.orderId,
    cell: (row: OrderAPI.Order) => (
      <p className="flex items-center *:text-base *:text-nowrap w-full lg:w-auto">
        <span className="text-lightgray">{row.orderId}</span>
      </p>
    ),
    sortable: true,
  },
  {
    name: "Date",
    selector: (row: OrderAPI.Order) => row.date,
    cell: (row: OrderAPI.Order) => (
      <p className="flex items-center *:text-base *:text-nowrap w-full lg:w-auto">
        <span className="text-lightgray">{row.date}</span>
      </p>
    ),
    sortable: true,
  },
  {
    name: "Ship to",
    selector: (row: OrderAPI.Order) => row.shipTo,
    cell: (row: OrderAPI.Order) => (
      <p className="flex items-center *:text-base *:text-nowrap w-full lg:w-auto">
        <span className="text-lightgray">{row.shipTo}</span>
      </p>
    ),
    sortable: true,
  },
  {
    name: "Order Total",
    selector: (row: OrderAPI.Order) => row.orderTotal,
    cell: (row: OrderAPI.Order) => (
      <p className="flex items-center *:text-base *:text-nowrap w-full lg:w-auto">
        <span className="text-lightgray">{row.orderTotal}</span>
      </p>
    ),
    sortable: true,
  },
  {
    name: "Status",
    selector: (row: OrderAPI.Order) => row.status,
    cell: (row: OrderAPI.Order) => (
      <p className="bg-green-600 text-sm font-semibold rounded-full text-white w-fit px-3 py-1">
        {row.status}
      </p>
    ),
    sortable: true,
    center: true,
  },
  {
    name: "Action",
    cell: () => (
      <p className="flex items-center gap-x-2 *:text-base *:text-nowrap w-full lg:w-auto">
        <i className="fa-regular fa-eye text-lightgray cursor-pointer hover:text-primary transition-all duration-300 ease-in"></i>
        <i className="fa-solid fa-arrows-rotate text-lightgray cursor-pointer hover:text-primary transition-all duration-300 ease-in"></i>
      </p>
    ),
    sortable: true,
    center: true,
  },
];

const OrdersListing = ({
  orders,
  pagination,
}: {
  orders: OrderAPI.Order[];
  pagination: ProductAPI.Pagination;
}) => {
  return (
    <div className="border rounded-lg p-4 lg:p-7 order-table">
      <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex items-center justify-between flex-wrap max-[767px]:relative">
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">
          My Order list
        </h3>
        <div className="flex items-center justify-end w-full mt-2 md:mt-0 md:w-1/2">
          <div className="relative flex-1 w-full">
            <input
              type="text"
              name="fullName"
              placeholder="Search"
              className="w-full h-11 rounded-full border border-black focus:border-primary outline-none pe-4 pl-11 py-2"
            />
            <i className="fas fa-search absolute top-4 left-5 text-primary"></i>
          </div>
          <DropdownMenu.Root modal={false}>
            <DropdownMenu.Trigger
              title="Select option"
              className="select-dropdown border-none pe-0"
            >
              <button
                title="Proceed To Checkout"
                className="btn btn-primary uppercase bg-transparent !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08] flex items-center"
              >
                <Image
                  className="me-2"
                  src="/images/icons/hamburger-icon.svg"
                  title="Filter"
                  alt="Filter"
                  width="18"
                  height="14"
                />
                <span>Filter</span>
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
              <DropdownMenu.Item
                className="select-dropdown-item"
                onSelect={() => alert("Profile selected")}
              >
                Material Item 1
              </DropdownMenu.Item>
              <DropdownMenu.Item
                className="select-dropdown-item"
                onSelect={() => alert("Settings selected")}
              >
                Material Item 2
              </DropdownMenu.Item>
              <DropdownMenu.Item
                className="select-dropdown-item"
                onSelect={() => alert("Logout selected")}
              >
                Material Item 3
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </div>
      </div>
      <div>
        <Table<OrderAPI.Order>
          columns={columns}
          data={orders}
          paginationData={pagination}
          paginationRowsPerPageOptions={[5, 10, 20]}
          customPagination={false}
          currentPage={1}
          localization={{ prevLabel: "Previous", nextLabel: "Next" }}
          handlePageChange={(page) => console.log("Page changed:", page)}
          handleChangeRowsPerPage={(limit) =>
            console.log("Rows per page:", limit)
          }
        />
      </div>
    </div>
  );
};

export default OrdersListing;
