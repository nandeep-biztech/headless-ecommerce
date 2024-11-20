import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const hostName = request.headers.get("host");
  const storeDetails = process.env.STORE_DETAILS;
  const localeValues = process.env.LOCALE_VALUES?.split(",") || [];
  const storeDetailData = storeDetails ? JSON.parse(storeDetails) : [];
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
    res = setCookies(res, localeToUse, store);
    // Check if the URL already contains the locale
    if (!localeValues.includes(localeInUrl)) {
      localeToUse = store.locale_code;
      res = setCookies(res, localeToUse, store);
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
    const locale = currentStore.locale_code;

    res = setCookies(res, locale, currentStore);

    // Rewrite the request to the correct locale path
    const rewrittenUrl = new URL(`/${locale}${pathname}`, request.url);

    // Rewrite to the locale-specific page (instead of Home Page)
    return NextResponse.rewrite(rewrittenUrl, { headers: res.headers });
  }

  return res;
}

// Helper function to set cookies
function setCookies(
  response: NextResponse,
  locale: string,
  store: { url: string; locale_code?: string; store_code: number }
) {
  response.cookies.set("CURRENT_LOCALE", locale, {
    httpOnly: true,
    path: "/",
    secure: true,
  });
  response.cookies.set("STORE_DETAILS", JSON.stringify(store), {
    httpOnly: true,
    path: "/",
  });

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|images).*)",
  ],
};
