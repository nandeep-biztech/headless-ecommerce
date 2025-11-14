import { useQuoteHookParams } from "@/hooks/useQuote";
import { QuoteProvider as ExternalQuoteProvider } from "headless-rfq";
import { useSetting } from "./SettingContext";

export const QuoteProvider = ({ children }: { children: React.ReactNode }) => {
  const params = useQuoteHookParams();
  const { designerSettings } = useSetting();
  return (
    <ExternalQuoteProvider
      quoteHookParams={params}
      isEnabled={designerSettings.rfqEnable}
    >
      {children}
    </ExternalQuoteProvider>
  );
};
