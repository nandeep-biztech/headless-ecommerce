import ResetPasswordView from "@/components/Auth/ResetPasswordView";
import { getLocaleDictionary } from "@/modules/translation";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.customer.label.setANewPassword,
    description: lDic.customer.label.setANewPassword,
  };
};

const CustomerResetPassword = async () => {
  return <ResetPasswordView />;
};

export default CustomerResetPassword;
