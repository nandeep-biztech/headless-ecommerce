import { getNewsletterSubscriptionStatus } from "@/actions/widget";
import NewsletterSubscription from "@/components/MyAccount/NewsletterSubscription";
import { getLocaleDictionary } from "@/modules/translation";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.customer.account.subscription,
    description: lDic.customer.account.subscription,
  };
};
const MyAccountSubscription = async () => {
  const lDic = await getLocaleDictionary();
  const newsletterSubscriptionStatus = await getNewsletterSubscriptionStatus();

  return (
    <div className="border rounded-lg p-4 lg:p-7">
      <div>
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium border-b mb-4 lg:mb-7 pb-3 lg:pb-5">
          {lDic.customer.account.subscription}
        </h3>
        <NewsletterSubscription
          newsletterSubscriptionStatus={newsletterSubscriptionStatus}
        />
      </div>
    </div>
  );
};

export default MyAccountSubscription;
