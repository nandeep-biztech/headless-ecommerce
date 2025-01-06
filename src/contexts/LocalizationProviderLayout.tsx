"use client";
import { Dictionary } from "@/app/dictionaries/types";
import { LocalizationProvider } from "@/contexts/LocalizationContext";
import React from "react";

const LocalizationProviderLayout = ({
  children,
  localization,
}: {
  children: React.ReactNode;
  localization: Dictionary;
}) => {
  return (
    <LocalizationProvider localization={localization}>
      {children}
    </LocalizationProvider>
  );
};

export default LocalizationProviderLayout;
