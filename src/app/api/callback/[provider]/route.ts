import { socialLoginUser } from "@/actions/customer";
import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import { ROUTES } from "@/constants/route";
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
  const protocol = req.headers.get("x-forwarded-proto") || "http";
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const hostUrl = host ? `${protocol}://${host}` : `${url.origin}`;

  const code = url.searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "Code not provided" }, { status: 400 });
  }

  if (!Object.values(SocialLoginEnum).includes(provider as SocialLoginEnum)) {
    return NextResponse.json({ error: "Invalid provider" }, { status: 400 });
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
      return NextResponse.json({ error: "An error occurred" }, { status: 500 });
    }
  } catch (error) {
    console.error("An error occurred", error);
    return NextResponse.json({ error: "An error occurred" }, { status: 500 });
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
