import { getPasswordSettings } from "@/actions/settings";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { Metadata } from "next";
import MyAccountEditView from "./MyAccountEditView";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.customer.account.accountInformation,
    description: lDic.customer.account.accountInformation,
  };
};

const MyAccountEdit = async () => {
  const lDic = await getLocaleDictionary();
  const config = await getPasswordSettings();
  return (
    <div className="border rounded-lg p-4 lg:p-7">
      <div>
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium border-b mb-4 lg:mb-7 pb-3 lg:pb-5">
          {lDic.customer.account.accountInformation}
        </h3>
        <MyAccountEditView config={config} />
      </div>
    </div>
  );
};

export default MyAccountEdit;
