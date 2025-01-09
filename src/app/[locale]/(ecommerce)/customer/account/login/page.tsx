import { Metadata } from "next";
import { getLocaleDictionary } from "@/utils/dictionaries";

import LoginView from "./LoginView";
import { getSocialSettings } from "@/actions/settings";
export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.login.customerLogin,
    description: lDic.login.customerLogin,
  };
};

const CustomerLogin = async () => {
  const config = await getSocialSettings();
  return <LoginView config={config} />;
};

export default CustomerLogin;
