import ForgotPasswordView from "@/components/Auth/ForgotPasswordView";
import { getLocaleDictionary } from "@/modules/translation";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.forgotPassword.forgotYourPassword,
    description: lDic.forgotPassword.forgotYourPassword,
  };
};

const CustomerForgotPassword = () => {
  return <ForgotPasswordView />;
};

export default CustomerForgotPassword;
