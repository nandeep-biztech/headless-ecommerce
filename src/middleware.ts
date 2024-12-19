import { NextResponse, type NextRequest } from "next/server";
import { setCookies } from "./utils/cookies";

type Store = {
  locale_code: string;
  url: string;
  store_id: number;
};

export function middleware(request: NextRequest) {
  const activeScenario = process.env.NEXT_PUBLIC_ACTIVE_SCENARIO;
  const { pathname } = request.nextUrl;
  let res = NextResponse.next();

  if (activeScenario === 'single') {
    const localeInUrl = pathname.split("/")[1];
    const storeCodes = (() => {
      try {
          return process.env.STORE_CODES ? JSON.parse(process.env.STORE_CODES) : [];
      } catch (error) {
          console.error("Invalid JSON in STORE_CODES:", error);
          return [];
      }
    })();
    const localeCodes = storeCodes.map((store: Store) => store.locale_code);
    let localeToUse = process.env.DEFAULT_LOCALE;
    let rewriteUrl = true;
    // Check if localeInUrl is in localeCodes
    if (localeCodes.includes(localeInUrl)) {
      localeToUse = localeInUrl;
      rewriteUrl = false;
    }
    const storeToUse = storeCodes.find((store: Store) => store.locale_code === localeToUse);
    res = setCookies(res, 'CURRENT_LOCALE', (localeToUse) as string);
    res = setCookies(res, 'STORE_DETAILS', JSON.stringify(storeToUse));
    if (rewriteUrl && localeInUrl == '') {
      const rewrittenUrl = new URL(`/${localeToUse}${pathname}`, request.url);
  
      res = NextResponse.redirect(rewrittenUrl, { headers: res.headers });
    }

    return res;
  } else {
    const hostName = request.headers.get("host");
    const storeDetails = (() => {
      try {
          return process.env.NEXT_PUBLIC_STORE_DETAILS ? JSON.parse(process.env.NEXT_PUBLIC_STORE_DETAILS) : [];
      } catch (error) {
          console.error("Invalid JSON in NEXT_PUBLIC_STORE_DETAILS:", error);
          return [];
      }
    })();
    const storeURLs = storeDetails.map((store: Store) => store.url);
    let localeToUse = process.env.DEFAULT_LOCALE;
    let storeToUse = storeDetails.find((store: Store) => store.locale_code === localeToUse);
    if (storeURLs.includes(hostName)) {
      storeToUse = storeDetails.find((store: Store) => store.url === hostName);
      localeToUse = storeToUse.locale_code;
    }
    res = setCookies(res, 'CURRENT_LOCALE', (localeToUse) as string);
    res = setCookies(res, 'STORE_DETAILS', JSON.stringify(storeToUse));
    const rewrittenUrl = new URL(`/${localeToUse}${pathname}`, request.url);

    // Rewrite to the locale-specific page (instead of Home Page)
    return NextResponse.rewrite(rewrittenUrl, { headers: res.headers });
  }
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|images).*)",
  ],
};
