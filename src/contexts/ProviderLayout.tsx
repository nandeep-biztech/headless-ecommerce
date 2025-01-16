"use client";
import { Dictionary } from "@/app/dictionaries/types";
import { LocalizationProvider } from "@/contexts/LocalizationContext";
import React from "react";
import { CustomerProvider } from "./CustomerContext";

const ProviderLayout = ({
  children,
  localization,
  locale,
  storeURL,
}: {
  children: React.ReactNode;
  localization: Dictionary;
  locale: string;
  storeURL: string;
}) => {
  return (
    <LocalizationProvider localization={localization} locale={locale} storeURL={storeURL}>
      <CustomerProvider>{children}</CustomerProvider>
    </LocalizationProvider>
  );
};

export default ProviderLayout;
