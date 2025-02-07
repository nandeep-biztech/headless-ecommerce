"use client";

import { subscribeToNewsletter } from "@/actions/widget";
import { useLocalization } from "@/contexts/LocalizationContext";
import { validEmail } from "@/utils/validation";
import { Button } from "headless-ui-components/Utilities/Button";
import { useState } from "react";

const FooterNewsletterSubscription = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { localization } = useLocalization();

  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isDisabled = loading || email.trim() === "";

  const handleSubscribe = async () => {
    setError(null);
    setSuccessMessage(null);
    setLoading(true);

    if (!validEmail(email)) {
      setError(localization.errors.email.invalid);
      setLoading(false);
      return;
    }

    try {
      const response = await subscribeToNewsletter(email);
      if (response.status === "success") {
        setSuccessMessage(
          response.message || localization.messages.newsletter.success
        );
      } else {
        setError(response.message || localization.messages.newsletter.error);
      }
      setEmail("");
    } catch (error) {
      console.error("Subscription error:", error);
      setError(localization.messages.newsletter.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-box-wrapper relative w-full">
      <input
        type="email"
        name="email"
        placeholder={localization.placeholders.email}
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
        title={localization.general.subscribe}
      >
        {localization.general.subscribe}
      </Button>
      {error && <p className="text-error mt-2">{error}</p>}
      {successMessage && (
        <p className="text-green-500 mt-2">{successMessage}</p>
      )}
    </div>
  );
};

export default FooterNewsletterSubscription;
