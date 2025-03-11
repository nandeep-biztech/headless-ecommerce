import { socialLoginUser } from "@/actions/auth";
import { getTokenExpirySettings } from "@/actions/settings";
import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import { ROUTES } from "@/constants/route";
import { getCurrentStoreURL } from "@/utils/store";
import { AuthAPI } from "headless-api-wrapper-types";

import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

enum SocialLoginEnum {
  Google = "google",
  Facebook = "facebook",
}

export async function GET(
  req: NextRequest,
  { params }: { params: { provider: AuthAPI.SocialLoginType } }
) {
  const { provider } = params;
  const url = new URL(req.url);

  const error = url.searchParams.get("error");
  const errorDescription = url.searchParams.get("error_description");
  const storeURL = getCurrentStoreURL();

  const protocol = req.headers.get("x-forwarded-proto") || "http";
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const hostUrl = host ? `${protocol}://${host}` : `${url.origin}`;
  if (!storeURL) {
    return NextResponse.redirect(hostUrl);
  }

  if (error) {
    console.error(`Login Error: ${error} - ${errorDescription}`);
    return NextResponse.redirect(
      `${storeURL}${
        ROUTES.LOGIN
      }?alert_type=error&alert_message=${encodeURIComponent(
        errorDescription || "An error occurred during social login."
      )}`
    );
  }

  const code = url.searchParams.get("code");

  if (!code) {
    return NextResponse.redirect(
      `${storeURL}${
        ROUTES.LOGIN
      }?alert_type=error&alert_message=${encodeURIComponent(
        "An error occurred during social login."
      )}`
    );
  }

  if (!Object.values(SocialLoginEnum).includes(provider as SocialLoginEnum)) {
    return NextResponse.redirect(
      `${storeURL}${
        ROUTES.LOGIN
      }?alert_type=error&alert_message=${encodeURIComponent("Invalid Request")}`
    );
  }

  try {
    const response = await handleSocialLogin(provider, code, hostUrl);
    if (response.status === "success" && response.data?.customerToken) {
      const expiryReesponse = await getTokenExpirySettings();
      const hours = expiryReesponse.customer;
      const expiryDate = new Date();
      expiryDate.setHours(expiryDate.getHours() + hours);
      cookies().set({
        name: COOKIE_STORAGE_KEY.AUTH_TOKEN,
        value: response.data.customerToken,
        httpOnly: true,
        secure: process.env.NODE_ENV == "production" ? true : false,
        path: "/",
        expires: expiryDate,
      });
      cookies().set({
        name: COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID,
        value: response.data.customerGroupId,
        httpOnly: true,
        secure: process.env.NODE_ENV == "production" ? true : false,
        expires: expiryDate,
      });
      return NextResponse.redirect(`${storeURL}${ROUTES.HOME}?socialLogin=true`);
    } else {
      return NextResponse.redirect(
        `${storeURL}${
          ROUTES.LOGIN
        }?alert_type=error&alert_message=${encodeURIComponent(
          "Unable to login at the moment. Please try again later"
        )}`
      );
    }
  } catch (error) {
    console.error("An error occurred", error);
    return NextResponse.redirect(
      `${storeURL}${
        ROUTES.LOGIN
      }?alert_type=error&alert_message=${encodeURIComponent(
        "Unable to login at the moment. Please try again later"
      )}`
    );
  }
}

async function handleSocialLogin(
  provider: AuthAPI.SocialLoginType,
  code: string,
  hostUrl: string
) {
  const redirectUri =
    provider === SocialLoginEnum.Google
      ? `${hostUrl}${ROUTES.GOOGLE_AUTH_REDIRECT}`
      : `${hostUrl}${ROUTES.FACEBOOK_AUTH_REDIRECT}`;

  const data = {
    type: provider,
    redirectUri,
    code,
  };

  return socialLoginUser(data);
}
