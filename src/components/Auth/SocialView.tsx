import { ROUTES } from "@/constants/route";
import { useAuthenticate } from "@/hooks/useAuthenticate";
import { AuthAPI } from "headless-api-wrapper-types";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React from "react";

interface SocialViewProps {
  isGoogleLoginEnabled: boolean;
  isFacebookLoginEnabled: boolean;
}

const SocialView = ({
  isGoogleLoginEnabled,
  isFacebookLoginEnabled,
}: SocialViewProps) => {
  const { socialLogin } = useAuthenticate();
  const searchParams = useSearchParams();
  const fetchSocialLoginUrl = async (provider: AuthAPI.SocialLoginType) => {
    const baseUrl = `${window.location.protocol}//${window.location.host}`;
    const redirect = searchParams.get("redirect");
    const processWishlist = searchParams.get("processWishlist");
    const redirectUris: Record<AuthAPI.SocialLoginType, string> = {
      google: `${baseUrl}${ROUTES.GOOGLE_AUTH_REDIRECT}?redirect=${redirect}&processWishlist=${processWishlist}`,
      facebook: `${baseUrl}${ROUTES.FACEBOOK_AUTH_REDIRECT}?redirect=${redirect}&processWishlist=${processWishlist}`,
    };
    const data = {
      type: provider,
      redirectUri: redirectUris[provider],
    };
    const response = await socialLogin(data);
    if (response && response.authTokenUrl) {
      window.location.href = response.authTokenUrl;
    }
  };
  return (
    <div className="mt-4">
      <div className="flex items-center gap-2 mb-4">
        <span className="border-t border-dashed w-full"></span>
        <span className="text-[12px] text-lightgray font-bold uppercase">
          Or
        </span>
        <span className="border-t border-dashed w-full"></span>
      </div>
      <div className={`grid grid-cols-1 gap-4 md:grid-cols-2`}>
        {isFacebookLoginEnabled && (
          <button
            title="Continue with Facebook"
            className="btn-common bg-blue-600 border-0 !px-4 flex items-center justify-center"
            onClick={() => fetchSocialLoginUrl("facebook")}
          >
            <i className="fa-brands fa-facebook text-white me-3 text-xl"></i>
            <span className="text-white xl:text-sm 3xl:text-base">
              Continue with Facebook
            </span>
          </button>
        )}
        {isGoogleLoginEnabled && (
          <button
            title="Continue with Google"
            className="btn-common bg-white border-0 shadow-[0px_0px_3px_0px_rgba(0,0,0,0.08),_0px_2px_3px_0px_rgba(0,0,0,0.17)] !px-4 flex items-center justify-center"
            onClick={() => fetchSocialLoginUrl("google")}
          >
            <Image
              className="me-3"
              src="/images/icons/google.svg"
              title="Continue with Google"
              alt="Continue with Google"
              width="20"
              height="20"
            />
            <span className="text-lightgray xl:text-sm 3xl:text-base">
              Continue with Google
            </span>
          </button>
        )}
      </div>
    </div>
  );
};

export default SocialView;
