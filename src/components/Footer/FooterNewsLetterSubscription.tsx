"use client";

import { subscribeToNewsletter, validEmail } from "@/actions/widget";
import { Button } from "headless-ui-components";
import { useState } from "react";

interface Props {
  localization: {
    newsLetterSuccess: string;
    invalidEmail: string;
    newsLetterError: string;
    emailPlaceHolder: string;
    subscribe: string;
  };
}

const FooterNewsletterSubscription = ({
  localization: {
    newsLetterSuccess,
    invalidEmail,
    newsLetterError,
    emailPlaceHolder,
    subscribe,
  },
}: Props) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isDisabled = loading || email.trim() === "";

  const handleSubscribe = async () => {
    setError(null);
    setSuccessMessage(null);
    setLoading(true);

    try {
      if (await validEmail(email)) {
        await subscribeToNewsletter(email);
        setSuccessMessage(newsLetterSuccess);
        setEmail("");
      } else {
        setError(invalidEmail);
      }
    } catch (error) {
      console.error("Subscription error:", error);
      setError(newsLetterError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-box-wrapper relative w-full">
      <input
        type="email"
        name="email"
        placeholder={emailPlaceHolder}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full h-[50px] rounded-full border border-transparent focus:border-primary outline-none pe-28 md:pe-44 pl-5 py-2"
        disabled={loading}
      />
      <Button
        className="btn-primary !absolute right-0 uppercase white-border !min-h-[50px]"
        onClick={handleSubscribe}
        loading={loading}
        disabled={isDisabled}
      >
        {subscribe}
      </Button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
      {successMessage && (
        <p className="text-green-500 mt-2">{successMessage}</p>
      )}
    </div>
  );
};

export default FooterNewsletterSubscription;
