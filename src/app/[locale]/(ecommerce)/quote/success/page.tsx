import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import { getLocaleDictionary } from "@/modules/translation/utils/dictionaries";
import QuoteSuccessPage from "./QuoteSuccessPage";
import { Metadata } from "next";
import { cookies } from "next/headers";

interface Props {
  searchParams: Promise<{
    quoteId?: string;
  }>;
}

export async function generateMetadata(): Promise<Metadata> {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.quote.quoteSuccessMessage,
    description: lDic.quote.quoteSuccessMessage,
  };
}

const page = async (props: Props) => {
  const searchParams = await props.searchParams;

  const isLoggedIn = Boolean(
    (await cookies()).get(COOKIE_STORAGE_KEY.AUTH_TOKEN)?.value
  );

  const decodeBase64Number = (value: string): number | null => {
    try {
      const decoded = atob(value || "").trim();
  
      // Check if decoded value is a valid number
      const num = Number(decoded);
      if (!Number.isFinite(num)) {
        return null;
      }
  
      return num;
    } catch (error) {
      console.error("Error decoding base64 value:", error);
      return null;
    }
  };
  
  const quoteId = decodeBase64Number(searchParams?.quoteId || "")?.toString() ?? "";
  return <QuoteSuccessPage isLoggedIn={isLoggedIn} quoteId={quoteId} />;
};

export default page;
