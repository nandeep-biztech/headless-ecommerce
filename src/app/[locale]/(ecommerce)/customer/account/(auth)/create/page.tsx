import RegisterView from "@/components/Auth/RegisterView";
import { getLocaleDictionary } from "@/modules/translation";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.registration.createAccount,
    description: lDic.registration.createAccount,
  };
};

const CustomerRegister = async () => {
  return <RegisterView />;
};

export default CustomerRegister;
