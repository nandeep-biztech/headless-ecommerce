import { socialLoginUser } from "@/actions/auth";
import { createAuthTokenCookie } from "@/actions/helper";
import { getTokenExpirySettings } from "@/actions/settings";
import { ROUTES } from "@/constants/route";
import { getCurrentStoreURL } from "@/utils/store";
import { AuthAPI } from "headless-api-wrapper-types";
import { NextRequest, NextResponse } from "next/server";

enum SocialLoginEnum {
  Google = "google",
  Facebook = "facebook",
}

export async function GET(
  req: NextRequest,
  props: { params: Promise<{ provider: AuthAPI.SocialLoginType }> }
) {
  const params = await props.params;
  const { provider } = params;
  const url = new URL(req.url);

  const error = url.searchParams.get("error");
  const errorDescription = url.searchParams.get("error_description");
  const storeURL = await getCurrentStoreURL();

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
      await createAuthTokenCookie(response.data.customerToken, expiryDate);
      return NextResponse.redirect(
        `${storeURL}${ROUTES.HOME}?socialLogin=true`
      );
    } else {
      return NextResponse.json(
        {
          error: "Unable to login at the moment. Please try again later.",
          details: response,
        },
        { status: 500 }
      );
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
    return NextResponse.json(
      {
        error: "Unable to login at the moment. Please try again later.",
        details: error,
      },
      { status: 500 }
    );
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
