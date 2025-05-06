import { ROUTES } from "@/constants/route";
import client from "@/lib/apiClient";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { getCurrentStoreURL } from "@/utils/store";
import { AccountAPI } from "headless-api-wrapper-types";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);

  const customerId = searchParams.get("customer_id");
  const confirmationKey = searchParams.get("confirmation_key");

  const storeURL = getCurrentStoreURL();
  const lDic = await getLocaleDictionary();

  const protocol = request.headers.get("x-forwarded-proto") || "http";
  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  const hostUrl = host ? `${protocol}://${host}` : `${origin}`;
  if (!storeURL) {
    return NextResponse.redirect(hostUrl);
  }

  if (!customerId || !confirmationKey)
    return NextResponse.redirect(
      `${storeURL}${
        ROUTES.LOGIN
      }?alert_type=error&alert_message=${encodeURIComponent(
        lDic.messages.accountVerify.error
      )}`
    );

  try {
    const response: AccountAPI.ConfirmAccountResponse = await (await client())
      .request("confirmAccount")
      .body({ customerId, confirmationKey })
      .execute();

    if (response.status === "success") {
      return NextResponse.redirect(
        `${storeURL}${
          ROUTES.LOGIN
        }?alert_type=success&alert_message=${encodeURIComponent(
          lDic.messages.accountVerify.success
        )}`
      );
    } else {
      return NextResponse.redirect(
        `${storeURL}${
          ROUTES.LOGIN
        }?alert_type=error&alert_message=${encodeURIComponent(
          response.message || lDic.messages.accountVerify.error
        )}`
      );
    }
  } catch (error) {
    console.error(`Failed to verify account:`, error);
    return NextResponse.redirect(
      `${storeURL}${
        ROUTES.LOGIN
      }?alert_type=error&alert_message=${encodeURIComponent(
        lDic.messages.accountVerify.error
      )}`
    );
  }
}
