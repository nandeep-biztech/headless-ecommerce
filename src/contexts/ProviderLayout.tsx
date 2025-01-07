"use client";
import { Dictionary } from "@/app/dictionaries/types";
import { LocalizationProvider } from "@/contexts/LocalizationContext";
import React from "react";
import { CustomerProvider } from "./CustomerContext";

const ProviderLayout = ({
  children,
  localization,
  locale,
}: {
  children: React.ReactNode;
  localization: Dictionary;
  locale: string;
}) => {
  return (
    <LocalizationProvider localization={localization} locale={locale}>
      <CustomerProvider>{children}</CustomerProvider>
    </LocalizationProvider>
  );
};

export default ProviderLayout;
