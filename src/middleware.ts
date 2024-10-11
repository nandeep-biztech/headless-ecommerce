import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const hostName = request.headers.get('host');
  const storeDetails = process.env.STORE_DETAILS;
  const localesValues = process.env.LOCALE_VALUES?.split(',') || [];
  const storeDetailData = storeDetails ? JSON.parse(storeDetails) : [];
  const { pathname } = request.nextUrl;
  const res = NextResponse.next();

  // Return early if no store details are found
  if (!storeDetailData.length) {
    return res;
  }

  // Get locale from URL or use the first locale in environment variable
  const localeInUrl = pathname.split('/')[1] || localesValues[0];

  // If there is only one store, set locale and store details cookies
  if (storeDetailData.length === 1 && localesValues.includes(localeInUrl)) {
    const singleStore = storeDetailData[0];
    setCookies(request, localeInUrl, singleStore);
    return res;
  }

  // Find the store based on the host name
  const currentStore = storeDetailData.find(
    (store: { url: string }) => store.url === hostName
  );

  // Set cookies for the current store and locale
  if (currentStore) {
    setCookies(request, currentStore.locale_code, currentStore);
  }

  return res;
}

// Helper function to set cookies
function setCookies(request: NextRequest, locale: string, store: { url: string; locale_code?: string; store_code: number }) {
  request.cookies.set({
    name: 'CURRENT_LOCALE',
    value: locale,
  });

  request.cookies.set({
    name: 'STORE_DETAILS',
    value: JSON.stringify(store),
  });
}

export const config = {
  matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)',
};
