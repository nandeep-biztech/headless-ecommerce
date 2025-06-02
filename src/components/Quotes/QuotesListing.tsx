"use client";

import { useLocalization } from '@/contexts/LocalizationContext';
import { useScrollTop } from '@/hooks/useScrollTop';
import React, { useEffect, useState } from 'react'
import QuotesListSkeletonLoader from './QuotesListSkeletonLoader';
import { Table } from 'headless-ui-components/Utilities/Table';
import { DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_TABLE, STATUS_COLORS } from '@/constants';
import { ProductAPI, QuoteAPI } from 'headless-api-wrapper-types';
import Link from 'next/link';
import { generateRoute } from '@/utils/helpers';
import { ROUTES } from '@/constants/route';
import { getMyAccountQuotes } from '@/actions/quote';

interface QuotesListingProps {
  currentPage: number;
  rowsPerPage: number;
  title: string;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  setRowsPerPage: React.Dispatch<React.SetStateAction<number>>;
}

const useColumns = () => {
  const { localization, storeURL } = useLocalization();

  return [
    {
      name: localization.quote.quote,
      selector: (row: QuoteAPI.QuoteListItem) => row.quoteId,
      cell: (row: QuoteAPI.QuoteListItem) => (
        <p className="flex items-center *:text-base *:text-nowrap w-full lg:w-auto">
          <span className="text-lightgray">{row.quoteId}</span>
        </p>
      ),
    },
    {
      name: localization.customer.account.date,
      selector: (row: QuoteAPI.QuoteListItem) => row.date,
      cell: (row: QuoteAPI.QuoteListItem) => (
        <p className="flex items-center *:text-base *:text-nowrap w-full lg:w-auto">
          <span className="text-lightgray">{row.date}</span>
        </p>
      ),
    },
    {
      name: localization.customer.account.status,
      selector: (row: QuoteAPI.QuoteListItem) => row.status,
      cell: (row: QuoteAPI.QuoteListItem) => (
        <p>
          <span
            className={`${
              STATUS_COLORS[
                (
                  row.status
                ).toLowerCase() as keyof typeof STATUS_COLORS
              ]
            } text-sm font-semibold rounded-full w-fit px-3 py-1 capitalize text-nowrap`}
          >
            {row.status}
          </span>
        </p>
      ),
    },
    {
      name: localization.customer.account.actions,
      cell: (row: QuoteAPI.QuoteListItem) => (
        <p className="flex items-center gap-x-3 *:text-base *:text-nowrap w-full lg:w-auto">
          <Link
            href={`${storeURL}/${generateRoute(ROUTES.MYACCOUNT_QUOTES_DETAILS, {
              quoteId: row.quoteId,
            })}`}
          >
            <i
              className="fa-regular fa-eye text-lightgray cursor-pointer hover:text-primary transition-all duration-300 ease-in"
              title={localization.customer.account.view}
            ></i>
          </Link>
        </p>
      ),
      center: true,
    },
  ];
};

const QuotesListing = ({
  currentPage,
  rowsPerPage,
  title,
  setCurrentPage,
  setRowsPerPage,
}: QuotesListingProps) => {
  const [quotes, setQuotes] = useState<QuoteAPI.QuoteListItem[] | []>([]);
  const [pagination, setPagination] = useState<ProductAPI.Pagination>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { localization } = useLocalization();
  const { handleScrollToTop } = useScrollTop();

  const columns = useColumns();

  const fetchQuotes = async (
    payload: Omit<QuoteAPI.QuoteItemsAccountRequest, "storeId" | "currencyCode">
  ) => {
    setIsLoading(true);
    const getOrderResponse = await getMyAccountQuotes(payload);
    setQuotes(getOrderResponse.data?.items ?? []);
    setPagination(getOrderResponse.data?.pagination ?? ({} as ProductAPI.Pagination));
    setIsLoading(false);
  };

  useEffect(() => {
    // Only fetch quotes if currentPage is valid and not the initial mount
    if (currentPage > 0) {
      fetchQuotes(
        {
          pageNumber: currentPage,
          limit: rowsPerPage,
        }
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, rowsPerPage]);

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
  return (
    <div className="border rounded-lg p-4 lg:p-7 order-table">
      <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex items-center justify-between flex-wrap max-[767px]:relative">
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">
          {title}
        </h3>
      </div>
      <div>
        {isLoading ? (
          <QuotesListSkeletonLoader />
        ) : quotes.length > 0 ? (
          <Table<QuoteAPI.QuoteListItem>
            columns={columns}
            data={quotes ?? []}
            paginationData={pagination ?? {} as ProductAPI.Pagination}
            paginationRowsPerPageOptions={
              DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_TABLE
            }
            customPagination={false}
            currentPage={currentPage}
            paginationServer={true}
            localization={{
              prevLabel: localization.pagination.prevLabel,
              nextLabel: localization.pagination.nextLabel,
            }}
            handlePageChange={handlePageChange}
            handleChangeRowsPerPage={handleChangeRowsPerPage}
            paginationPerPage={rowsPerPage}
          />
        ): (
          <div className="text-center text-gray-500 py-8">
            {localization.quote.noQuotesFound}
          </div>
        )}
      </div>
    </div>
  );
}

export default QuotesListing
