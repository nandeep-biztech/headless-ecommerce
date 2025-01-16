import { getLocaleDictionary } from "@/utils/dictionaries";
import { Metadata } from "next";
import ForgotPasswordView from "./ForgotPasswordView";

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
