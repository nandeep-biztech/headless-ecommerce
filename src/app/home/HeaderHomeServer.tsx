import React from "react";
import fetchHeaderData from "./header";
import { WidgetAPI } from "headless-api-wrapper-types";
import HeaderHome from "./HeaderHome";
type HeaderInfoResponse = WidgetAPI.GetHeaderInfoResponse;
const HeaderHomeServer = async () => {
  const headerData = (await fetchHeaderData()) ?? ({} as HeaderInfoResponse);
  return <HeaderHome headerData={headerData} />;
};

export default HeaderHomeServer;
