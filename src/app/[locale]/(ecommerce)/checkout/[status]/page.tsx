import { getLocaleDictionary } from "@/utils/dictionaries";
import Image from "next/image";
import ViewOrderButton from "./ViewOrderButton";
import ContinueShoppingButton from "./ContinueShoppingButton";
import { Metadata } from "next";

interface Props {
  params: {
    status: "success" | "cancel";
  };
  searchParams?: {
    orderId: string;
    incrementId: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lDic = await getLocaleDictionary();

  return {
    title:
      params.status === "success"
        ? lDic.checkout.orderSuccessMessage
        : lDic.checkout.orderCancelMessage,
    description:
      params.status === "success"
        ? lDic.checkout.orderSuccessMessage
        : lDic.checkout.orderCancelMessage,
  };
}

const OrderStatusPage = async ({ params, searchParams }: Props) => {
  const lDic = await getLocaleDictionary();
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
          <p className="text-lightgray mt-2">{lDic.checkout.orderCancelInfo}</p>
        )}
        <ContinueShoppingButton isCancel={params.status === "cancel"} />
      </div>
    </section>
  );
};

export default OrderStatusPage;
