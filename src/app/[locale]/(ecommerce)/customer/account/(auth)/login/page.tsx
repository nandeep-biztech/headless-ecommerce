import { Metadata } from "next";
import { getLocaleDictionary } from "@/utils/dictionaries";
import LoginView from "@/components/Auth/LoginView";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.login.customerLogin,
    description: lDic.login.customerLogin,
  };
};

const CustomerLogin = async () => {
  return <LoginView />;
};

export default CustomerLogin;
