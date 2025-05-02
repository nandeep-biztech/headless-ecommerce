"use client";

import QuotesListing from '@/components/Quotes/QuotesListing';
import { DEFAULT_ROWS_PER_PAGE_FOR_TABLE } from '@/constants';
import { useLocalization } from '@/contexts/LocalizationContext';
import { useSEODetails } from '@/hooks/useSEODetails';
import React, { useState } from 'react'

const MyAccountQuotes = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(
    DEFAULT_ROWS_PER_PAGE_FOR_TABLE
  );
  const { localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  setSEODetails({
    metaTitle: localization.quotes.myQuotes,
    metaDescription: localization.quotes.myQuotes,
    metaKeywords: localization.quotes.myQuotes,
  });
  return (
    <QuotesListing
      currentPage={currentPage}
      rowsPerPage={rowsPerPage}
      title={localization.quotes.myQuotes}
      setCurrentPage={setCurrentPage}
      setRowsPerPage={setRowsPerPage}
    />
  )
}

export default MyAccountQuotes;
