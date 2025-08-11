import { setCookies } from '@/utils/cookies';
import { getStoreConfigurations } from "@/utils/helpers";
import { NextResponse, type NextRequest } from "next/server";

export function localeMiddleware(request: NextRequest) {
  const hostName = request.headers.get("host");
  const localeValues = process.env.LOCALE_VALUES?.split(",") || [];
  const storeDetailData = getStoreConfigurations() ?? [];
  const { pathname } = request.nextUrl;
  let res = NextResponse.next();

  // Return early if no store details are found
  if (!storeDetailData.length) {
    return res;
  }

  // Check if the app is in single-store or multi-store mode
  const isSingleStore = storeDetailData.length === 1;

  // Single Store Behavior
  if (isSingleStore) {
    const localeInUrl = pathname.split("/")[1];
    const store = storeDetailData[0];

    // If locale is not in URL, serve the page based on the default locale
    let localeToUse = localeInUrl;
    res = setCookies(res, "CURRENT_LOCALE", localeToUse);
    res = setCookies(res, "CURRENT_STORE_CODE", store.storeCode);
    res = setCookies(res, "STORE_DETAILS", JSON.stringify(store));
    // Check if the URL already contains the locale
    if (!localeValues.includes(localeInUrl)) {
      localeToUse = store.storeCode;
      res = setCookies(res, "CURRENT_LOCALE", localeToUse);
      const rewrittenUrl = new URL(`/${localeToUse}${pathname}`, request.url);

      return NextResponse.redirect(rewrittenUrl, { headers: res.headers });
    }
    return res;
  }

  // Multi-Store Behavior
  const currentStore = storeDetailData.find(
    (store: { url: string }) => store.url === hostName
  );

  if (currentStore) {
    // Set locale based on store details
    const locale = currentStore.storeCode;

    res = setCookies(res, "CURRENT_LOCALE", locale);
    res = setCookies(res, "CURRENT_STORE_CODE", currentStore.storeCode);
    res = setCookies(res, "STORE_DETAILS", JSON.stringify(currentStore));

    // Rewrite the request to the correct locale path
    const rewrittenUrl = new URL(`/${locale}${pathname}`, request.url);

    // Rewrite to the locale-specific page (instead of Home Page)
    return NextResponse.rewrite(rewrittenUrl, { headers: res.headers });
  }

  return res;
}

export const config = {
  matcher: ["/", "/((?!_next).*)"],
};