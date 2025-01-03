"use client";

import { subscribeToNewsletter } from "@/actions/widget";
import { validEmail } from "@/utils/validation";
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

    if (!validEmail(email)) {
      setError(invalidEmail);
      setLoading(false);
      return;
    }

    try {
      await subscribeToNewsletter(email);
      setSuccessMessage(newsLetterSuccess);
      setEmail("");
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
        className="w-full h-10 md:h-[50px] rounded-full border border-transparent focus:border-primary outline-none pe-28 md:pe-44 pl-5 py-2"
        disabled={loading}
      />
      <Button
        className="btn-primary !absolute right-0 uppercase white-border !min-h-10 md:!min-h-[50px] after:hidden hover:opacity-50 transition-all duration-300 ease-in *:!text-white"
        onClick={handleSubscribe}
        loading={loading}
        disabled={isDisabled}
        title={subscribe}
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
