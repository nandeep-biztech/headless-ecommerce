import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";

const FrequentlyAskedQuestions = () => {
  return (
    <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container container-small">
        <h2 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium pb-5 md:pb-8 xl:pb-[50px]">
          Frequently Asked Questions
        </h2>
        <Accordion.Root
          className="w-full"
          type="single"
          defaultValue="item-1"
          collapsible
        >
          <Accordion.Item
            value="item-1"
            className="overflow-hidden border-b first:border-t"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex items-center text-left justify-between w-full font-medium md:text-lg py-2.5 ">
                Can banner stands be used outdoors?
                <ChevronDownIcon
                  className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                  aria-hidden
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
              <div className="pb-3">
                Curabitur nisi. Phasellus blandit leo ut odio. Donec posuere
                vulputate arcu. Donec mi odio, faucibus at, scelerisque quis,
                convallis in,
              </div>
            </Accordion.Content>
          </Accordion.Item>
          <Accordion.Item
            value="item-2"
            className="overflow-hidden border-b first:border-t"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex items-center text-left justify-between w-full font-medium md:text-lg py-2.5 ">
                Can banner stands be used outdoors?
                <ChevronDownIcon
                  className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                  aria-hidden
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
              <div className="pb-3">
                Curabitur nisi. Phasellus blandit leo ut odio. Donec posuere
                vulputate arcu. Donec mi odio, faucibus at, scelerisque quis,
                convallis in,
              </div>
            </Accordion.Content>
          </Accordion.Item>
          <Accordion.Item
            value="item-3"
            className="overflow-hidden border-b first:border-t"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex items-center text-left justify-between w-full font-medium md:text-lg py-2.5 ">
                Can banner stands be used outdoors?
                <ChevronDownIcon
                  className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                  aria-hidden
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
              <div className="pb-3">
                Curabitur nisi. Phasellus blandit leo ut odio. Donec posuere
                vulputate arcu. Donec mi odio, faucibus at, scelerisque quis,
                convallis in,
              </div>
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
      </div>
    </div>
  );
};

export default FrequentlyAskedQuestions;
