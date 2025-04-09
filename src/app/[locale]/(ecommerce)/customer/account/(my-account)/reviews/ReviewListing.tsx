"use client";

import ListingComponent from '@/components/ListingComponent';
import { DEFAULT_ROWS_PER_PAGE_FOR_TABLE } from '@/constants';
import React, { useState } from 'react';

const ReviewListing = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(DEFAULT_ROWS_PER_PAGE_FOR_TABLE);

  return <ListingComponent
    currentPage={currentPage}
    limit={limit}
    setCurrentLimit={setLimit}
    setCurrentPage={setCurrentPage} />;
}

export default ReviewListing
