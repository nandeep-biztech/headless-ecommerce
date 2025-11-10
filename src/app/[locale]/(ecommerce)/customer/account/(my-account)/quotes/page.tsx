"use client";

import {
  DEFAULT_ROWS_PER_PAGE_FOR_TABLE,
  DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_TABLE,
  getStatusColor,
} from "@/constants";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useSEODetails } from "@/hooks/useSEODetails";
import { QuotesListing } from "headless-rfq/CustomerQuote";
import Link from "next/link";
import { getMyAccountQuotes } from "@/actions/quote";

const MyAccountQuotes = () => {
  const { localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  setSEODetails({
    metaTitle: localization.quote.myQuotes,
    metaDescription: localization.quote.myQuotes,
    metaKeywords: localization.quote.myQuotes,
  });
  return (
    <QuotesListing
      title={localization.quote.myQuotes}
      getStatusColor={getStatusColor}
      LinkComponent={Link}
      getMyAccountQuotes={getMyAccountQuotes}
      DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_TABLE={
        DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_TABLE
      }
      DEFAULT_ROWS_PER_PAGE_FOR_TABLE={DEFAULT_ROWS_PER_PAGE_FOR_TABLE}
    />
  );
};

export default MyAccountQuotes;
