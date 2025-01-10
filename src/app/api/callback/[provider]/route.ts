import { socialLoginUser } from "@/actions/customer";
import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import { ROUTES } from "@/constants/route";
import { getCookie } from "@/utils/cookies";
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
  const currentLocale = getCookie("CURRENT_LOCALE") || "en";

  const protocol = req.headers.get("x-forwarded-proto") || "http";
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const hostUrl = host ? `${protocol}://${host}` : `${url.origin}`;

  if (error) {
    console.error(`Login Error: ${error} - ${errorDescription}`);
    return NextResponse.redirect(
      `${hostUrl}/${currentLocale}${
        ROUTES.LOGIN
      }?alert_type=error&alert_message=${encodeURIComponent(
        errorDescription || "An error occurred during social login."
      )}`
    );
  }

  const code = url.searchParams.get("code");

  if (!code) {
    return NextResponse.redirect(
      `/${currentLocale}${
        ROUTES.LOGIN
      }?alert_type=error&alert_message=${encodeURIComponent(
        "An error occurred during social login."
      )}`
    );
  }

  if (!Object.values(SocialLoginEnum).includes(provider as SocialLoginEnum)) {
    return NextResponse.redirect(
      `${hostUrl}/${currentLocale}${
        ROUTES.LOGIN
      }?alert_type=error&alert_message=${encodeURIComponent("Invalid Request")}`
    );
  }

  try {
    const response = await handleSocialLogin(provider, code, hostUrl);

    if (response.status === "success" && response.data?.customerToken) {
      cookies().set({
        name: COOKIE_STORAGE_KEY.AUTH_TOKEN,
        value: response.data.customerToken,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
      });
      return NextResponse.redirect(`${hostUrl}${ROUTES.HOME}`);
    } else {
      return NextResponse.redirect(
        `${hostUrl}/${currentLocale}${
          ROUTES.LOGIN
        }?alert_type=error&alert_message=${encodeURIComponent(
          "Unable to login at the moment. Please try again later"
        )}`
      );
    }
  } catch (error) {
    console.error("An error occurred", error);
    return NextResponse.redirect(
      `${hostUrl}/${currentLocale}${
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
