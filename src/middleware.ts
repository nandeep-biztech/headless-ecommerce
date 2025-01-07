import { NextResponse, type NextRequest } from "next/server";
import { setCookies } from "./utils/cookies";

type Store = {
  localeCode: string;
  url: string;
  storeId: number;
  withCode: boolean;
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstPathName = pathname.split("/")[1];
  const hostName = request.headers.get("host") ?? request.nextUrl.hostname;
  const protocol = request.nextUrl.protocol;
  let res = NextResponse.next();
  const storeDetails = (() => {
    try {
        return process.env.NEXT_PUBLIC_STORE_DETAILS ? JSON.parse(process.env.NEXT_PUBLIC_STORE_DETAILS) : [];
    } catch (error) {
        console.error("Invalid JSON in NEXT_PUBLIC_STORE_DETAILS:", error);
        return [];
    }
  })();
  const store = storeDetails.filter((store: Store) => {
    return store.url === hostName
  });
  if (store.length === 1) {
    const currentStore = store[0];
    const currentLocale = currentStore.localeCode;
    res = setCookies(res, 'CURRENT_LOCALE', (currentLocale) as string);
    res = setCookies(res, 'STORE_DETAILS', JSON.stringify(currentStore));
    if (currentStore.withCode && currentLocale !== firstPathName) {
      if (currentLocale !== firstPathName) {
        const rewrittenUrl = new URL(`/${currentLocale}${pathname}`, `${protocol}//${hostName}`);
        return NextResponse.redirect(rewrittenUrl, { headers: res.headers });
      }
    } else {
      const rewrittenUrl = new URL(`/${currentLocale}${pathname}`, request.url);
      return NextResponse.rewrite(rewrittenUrl, { headers: res.headers });
    }
    return res;
  } else {
    if (firstPathName === '') {
      res = handleStoreRedirect(res, store[0], pathname, protocol, hostName, request, firstPathName);
    } else {
      const correctStore = store.find((store: Store) => {
        return store.localeCode === firstPathName;
      });
      res = handleStoreRedirect(res, correctStore, pathname, protocol, hostName, request, firstPathName);
    }
    return res;
  }
}

function handleStoreRedirect(res: NextResponse, currentStore: Store, pathname: string, protocol: string, hostName: string, request: NextRequest, firstPathName: string) {
  const currentLocale = currentStore.localeCode;
  res = setCookies(res, 'CURRENT_LOCALE', currentLocale);
  res = setCookies(res, 'STORE_DETAILS', JSON.stringify(currentStore));
  if (currentStore.withCode && currentLocale !== firstPathName) {
      const rewrittenUrl = new URL(`/${currentLocale}${pathname}`, `${protocol}//${hostName}`);
      return NextResponse.redirect(rewrittenUrl, { headers: res.headers });
  } else {
      const rewrittenUrl = new URL(`/${currentLocale}${pathname}`, request.url);
      return NextResponse.rewrite(rewrittenUrl, { headers: res.headers });
  }
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|images).*)",
  ],
};
