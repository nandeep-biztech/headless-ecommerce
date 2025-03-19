import { getLocaleDictionary } from "@/utils/dictionaries";
import Image from "next/image";
import Link from "next/link";
import ViewOrderButton from "./ViewOrderButton";
import { getCurrentStoreURL } from "@/utils/store";
import { ROUTES } from "@/constants/route";

interface Props {
  params: {
    status: "success" | "cancel";
  };
  searchParams?: {
    orderId: string;
    incrementId: string;
  };
}

const OrderStatusPage = async ({ params, searchParams }: Props) => {
  const lDic = await getLocaleDictionary();
  const storeURL = getCurrentStoreURL();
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
      : lDic.checkout.orderCancelMessage;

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
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold">
          {orderMessage}
        </h2>
        {params.status === "success" &&
          searchParams?.orderId &&
          searchParams?.incrementId && (
            <>
              <p className="text-lightgray mt-2">
                {lDic.checkout.orderNumberInfo}: {searchParams.incrementId}.
              </p>
              <p className="text-lightgray mt-1">
                {lDic.checkout.orderEmailTrackingInfo}
              </p>
              <ViewOrderButton orderId={searchParams.orderId} />
            </>
          )}
        {params.status === "cancel" && (
          <p className="text-lightgray mt-2">
            {lDic.checkout.orderCancelInfo}
          </p>
        )}
        <div className="max-[767px]:w-full mt-5">
          <Link
            href={`${storeURL}${ROUTES.HOME}`}
            title={lDic.general.continueShopping}
            className="btn btn-primary block uppercase bg-transparent w-full !px-6 border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
          >
            <i className="fa fa-chevron-left mr-2 text-sm"></i>
            <span>{lDic.general.continueShopping}</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OrderStatusPage;
