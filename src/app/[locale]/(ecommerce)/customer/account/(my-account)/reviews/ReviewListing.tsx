"use client";

import ListingComponent from '@/components/ListingComponent';
import React, { useState } from 'react';

const ReviewListing = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(5);

  return <ListingComponent
    currentPage={currentPage}
    limit={limit}
    setCurrentLimit={setLimit}
    setCurrentPage={setCurrentPage} />;
}

export default ReviewListing
