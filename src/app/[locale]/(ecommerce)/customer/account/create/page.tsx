import { Metadata } from "next";
import { getPasswordSettings } from "@/actions/settings";
import { getLocaleDictionary } from "@/utils/dictionaries";
import RegisterView from "./RegisterView";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.registration.createAccount,
    description: lDic.registration.createAccount,
  };
};

const CustomerRegister = async () => {
  const config = await getPasswordSettings();

  return <RegisterView config={config} />;
};

export default CustomerRegister;
