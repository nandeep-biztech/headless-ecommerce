import { getLocaleDictionary } from "@/modules/translation";
import Image from "next/image";
import { Metadata } from "next";
import Link from "next/link";
import { getCurrentStoreURL } from "@/utils/store";
import { ROUTES } from "@/constants/route";
import { cookies } from "next/headers";
import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import { generateRoute } from "@/utils/helpers";

interface Props {
  params: Promise<{
    status: "success" | "cancel";
  }>;
  searchParams: Promise<{
    orderId?: string;
    incrementId?: string;
    type?: "cancel" | "error";
    cancelMsg?: string;
  }>;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const searchParams = await props.searchParams;
  const params = await props.params;
  const lDic = await getLocaleDictionary();

  return {
    title:
      params.status === "success"
        ? lDic.checkout.orderSuccessMessage
        : searchParams?.type === "error"
        ? lDic.general.error
        : lDic.checkout.orderCancelMessage,
    description:
      params.status === "success"
        ? lDic.checkout.orderSuccessMessage
        : searchParams?.type === "error"
        ? lDic.general.error
        : lDic.checkout.orderCancelMessage,
  };
}

const OrderStatusPage = async (props: Props) => {
  const searchParams = await props.searchParams;
  const params = await props.params;
  const lDic = await getLocaleDictionary();
  const storeURL = await getCurrentStoreURL();

  const image =
    params.status === "success"
      ? "/images/order-success.svg"
      : "/images/order-cancel.svg";
  const imageAlt =
    params.status === "success"
      ? lDic.checkout.orderSucces
      : lDic.checkout.orderCancel;

  const orderMessage =
    params.status === "success"
      ? lDic.checkout.orderSuccessMessage
      : searchParams?.type === "error"
      ? lDic.general.error
      : lDic.checkout.orderCancelMessage;

  const isLoggedIn = (await cookies()).get(
    COOKIE_STORAGE_KEY.AUTH_TOKEN
  )?.value;

  const decodeBase64 = (value: string) => {
    try {
      return atob(value || "");
    } catch (error) {
      console.error("Error decodeing base64 value:", error);
      return null;
    }
  };

  const orderId = decodeBase64(searchParams?.orderId || "");
  const incrementId = decodeBase64(searchParams?.incrementId || "");

  if (params.status === "success" && (!orderId || !incrementId))
    return (
      <section>
        <div className="flex flex-col items-center justify-center min-h-[calc(100dvh-190px)] !px-5">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold">
            {lDic.checkout.orderNotFoundMessage}
          </h2>
        </div>
      </section>
    );

  return (
    <section>
      <div className="flex flex-col items-center justify-center min-h-[calc(100dvh-190px)] !px-5">
        <Image
          src={image}
          alt={imageAlt}
          width={300}
          height={300}
          priority={false}
          loading="lazy"
          className="mx-auto mb-5"
        />
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-center">
          {orderMessage}
        </h2>
        {params.status === "success" && orderId && incrementId && (
          <>
            <p className="text-lightgray mt-2 text-center">
              {lDic.checkout.orderNumberInfo}: {incrementId}.
            </p>
            <p className="text-lightgray mt-1 text-center">
              {lDic.checkout.orderEmailTrackingInfo}
            </p>
            {isLoggedIn && (
              <div className="mt-5">
                <Link
                  href={`${storeURL}${generateRoute(
                    ROUTES.MYACCOUNT_ORDER_DETAILS,
                    {
                      orderId: orderId,
                    }
                  )}`}
                  title={lDic.checkout.viewOrder}
                  className="btn btn-primary flex items-center uppercase bg-transparent w-full md:w-auto !px-6 border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
                >
                  <span>{lDic.checkout.viewOrder}</span>
                </Link>
              </div>
            )}
          </>
        )}
        {params.status === "cancel" && (
          <p className="text-lightgray mt-2 text-center">
            {searchParams?.cancelMsg ||
              (searchParams?.type === "error"
                ? ""
                : lDic.checkout.orderCancelInfo)}
          </p>
        )}

        {(!isLoggedIn || params.status === "cancel") && (
          <div className="mt-5">
            <Link
              href={`${storeURL}${ROUTES.HOME}`}
              title={lDic.general.continueShopping}
              className="btn btn-primary flex items-center uppercase bg-transparent w-full !px-6 border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
            >
              <i className="fa fa-chevron-left mr-2 text-sm"></i>
              <span>{lDic.general.continueShopping}</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default OrderStatusPage;
