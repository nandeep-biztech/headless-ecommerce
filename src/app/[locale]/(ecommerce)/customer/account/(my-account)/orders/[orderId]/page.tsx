import * as Tabs from "@radix-ui/react-tabs";

const OrderDetailPage = () => {
  return (
    <>
      <div className="mb-6 flex items-start justify-between flex-wrap">
        <div className="flex flex-wrap items-center">
          <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">
            Order # 000000002
          </h3>
          <p className="bg-green-600/15 text-green-600 rounded-md text-[12px] font-semibold px-1.5 py-1 ms-6">
            Complete
          </p>
          <p className="lg:text-lg text-lightgray mt-4 w-full">
            December 18, 2016
          </p>
        </div>
        <div className="flex items-center gap-x-5">
          <button className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0">
            Reorder
          </button>
          <button className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0">
            Print Order
          </button>
        </div>
      </div>
      <Tabs.Root className="w-full" defaultValue="tab3">
        <Tabs.List className="flex border-b mb-5 overflow-x-auto">
          <Tabs.Trigger
            className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-primary data-[state=active]:text-primary !ml-0 md:py-2 mx-6"
            value="tab10"
            title="Items Ordered"
          >
            <h2 className="text-inherit">Items Ordered</h2>
          </Tabs.Trigger>
          <Tabs.Trigger
            className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-primary data-[state=active]:text-primary md:py-2 mx-6 text-center"
            value="tab11"
            title="Invoice"
          >
            <h2 className="text-inherit">Invoice</h2>
          </Tabs.Trigger>
          <Tabs.Trigger
            className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-primary data-[state=active]:text-primary md:py-2 mx-6 text-center"
            value="tab12"
            title="Refunds"
          >
            <h2 className="text-inherit">Refunds</h2>
          </Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content className="" value="tab10">
          <div className="border rounded-lg p-4 lg:p-7">
            <div>
              <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex items-center justify-between flex-wrap">
                <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">
                  Refund #000000001
                </h3>
                <div className="flex items-center gap-x-5">
                  <button className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0">
                    Print All Refunds
                  </button>
                  <button className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0">
                    Print Refund
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Tabs.Content>
        <Tabs.Content className="" value="tab11">
          <p>Content for Tab 2</p>
        </Tabs.Content>
        <Tabs.Content className="" value="tab12">
          <p>Content for Tab 3</p>
        </Tabs.Content>
      </Tabs.Root>
    </>
  );
};

export default OrderDetailPage;
