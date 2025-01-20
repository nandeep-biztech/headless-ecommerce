import { getLocaleDictionary } from "@/utils/dictionaries";
import { Metadata } from "next";

import ResetPasswordView from "./ResetPasswordView";
import { getPasswordSettings } from "@/actions/settings";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.customer.label.setANewPassword,
    description: lDic.customer.label.setANewPassword,
  };
};

const CustomerResetPassword = async () => {
  const config = await getPasswordSettings();
  return <ResetPasswordView config={config} />;
};

export default CustomerResetPassword;
