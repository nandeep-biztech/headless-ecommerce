"use client";

import { useLocalization } from '@/contexts/LocalizationContext';
import React, { useEffect, useState } from 'react';
import { Table } from "headless-ui-components/Utilities/Table";
import { ReviewAPI } from 'headless-api-wrapper-types';
import { fetchClient } from '@/lib/fetchClient';
import { API_ROUTES } from '@/constants/apiRoutes';
import ReviewListingSkeleton from './ReviewListingSkeleton';
import ReviewCellData from './ReviewCellData';

const ReviewListing = () => {
  const { localization } = useLocalization();
  const [customerReviews, setCustomerReviews] = useState<ReviewAPI.Review[] | []>([]);
  const [isLoading, setIsLoading] = useState(true);
  const pageNumber = 1;
  useEffect(() => {
    const fetchCustomerReviews = async () => {
      setIsLoading(true);
      try {
        const response: ReviewAPI.GetReviewsResponse | null = await fetchClient
          .endpoint(API_ROUTES.GET_ACCOUNT_REVIEW)
          .get({ pageNumber: pageNumber });
        if (response?.status === "success" && response.data) {
          console.log(response.data, 'response.data')
          setCustomerReviews(response.data.reviews);
        }
        setIsLoading(false);
      } catch (error) {
        console.error("Failed to fetch customer info:", error);
        setIsLoading(false);
      }
    };

    fetchCustomerReviews();
  }, []);
  const columns = [
    {
      name: 'Products',
      selector: (row: ReviewAPI.Review) => row.product.title,
      sortable: true,
      cell: (row: ReviewAPI.Review) => <ReviewCellData rowData={row} column='product' localization={localization} />
    },
    {
      name: 'Reviews',
      selector: (row: ReviewAPI.Review) => row.reviewId,
      sortable: true,
      cell: (row: ReviewAPI.Review) => <ReviewCellData rowData={row} column='reviews' localization={localization} />
    },
    {
      name: 'Status',
      selector: (row: ReviewAPI.Review) => <ReviewCellData rowData={row} column='status' localization={localization} />,
      sortable: true,
      center: true
    },
  ];

  return (
    <>
      {isLoading ? (
        <ReviewListingSkeleton />
      ) : (
        <Table 
          data={customerReviews}
          columns={columns}
          progressPending={isLoading}
          customPagination={true}
          localization={{
            prevLabel: localization.pagination.prevLabel,
            nextLabel: localization.pagination.nextLabel,
          }}
        />
      )}
    </>
  )
}

export default ReviewListing
