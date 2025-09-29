"use client";

import { setNewsletterSubscription } from "@/actions/widget";
import { NEWSLETTER_SUBSCRIPTION_STATUS } from "@/constants/customer";
import { useLocalization } from "@/contexts/LocalizationContext";
import { NewsletterAPI } from "headless-api-wrapper-types";
import { NewsletterSubscriptionForm } from "headless-ui-components/Account";
import { Alert, useAlert } from "headless-ui-components/Utilities/Alert";
import React from "react";
import { useCustomerInfo } from "@/contexts/CustomerContext";

const NewsletterSubscription = ({
  newsletterSubscriptionStatus,
}: {
  newsletterSubscriptionStatus: NewsletterAPI.GetNewsletterSubscriptionStatusResult;
}) => {
  const { customerInfo } = useCustomerInfo();
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();

  const handleFormSubmit = async (data: { generalSubscription: boolean }) => {
    const res = await setNewsletterSubscription({
      email: customerInfo?.email || "",
      subscriberStatus: data.generalSubscription
        ? NEWSLETTER_SUBSCRIPTION_STATUS.SUBSCRIBED
        : NEWSLETTER_SUBSCRIPTION_STATUS.UNSUBSCRIBED,
    });
    if (res.status === "success") {
      showAlert(
        res.message || localization.messages.newsletter.updateSuccess,
        "success"
      );
    } else {
      showAlert(
        res.message || localization.messages.newsletter.updateError,
        "error"
      );
    }
  };

  return (
    <>
      {alert && (
        <Alert message={alert.message} type={alert.type} onClose={clearAlert} />
      )}
      <NewsletterSubscriptionForm
        onSubmit={handleFormSubmit}
        localization={{
          generalSubscriptionLabel:
            localization.customer.account.generalSubscriptionLabel,
          subscriptionOption: localization.customer.account.subscriptionOption,
          saveAccountInformationLabel: localization.general.save,
        }}
        defaultValues={{
          generalSubscription:
            newsletterSubscriptionStatus.subscriberStatus ===
            NEWSLETTER_SUBSCRIPTION_STATUS.SUBSCRIBED,
        }}
      />
    </>
  );
};

export default NewsletterSubscription;
