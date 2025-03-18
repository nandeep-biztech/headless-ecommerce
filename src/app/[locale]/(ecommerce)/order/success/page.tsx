const OrderSuccessPage = () => {
  return (
    <section>
      <div className="container">
        <div className="flex justify-center bg-gray-50 mt-[40px] xl:mt-[54px] 2xl:mt-[70px]">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center max-w-md w-full">
            <h1 className="text-2xl font-semibold text-green-600">
              Order Placed Successfully!
            </h1>
            <p className="text-gray-700 mt-2">
              Thank you for your purchase. Your order has been placed
              successfully.
            </p>

            {/* {!isGuest && (
          <button
            onClick={() => router.push("/account/orders")}
            className="mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
          >
            View Order
          </button>
        )} */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderSuccessPage;
