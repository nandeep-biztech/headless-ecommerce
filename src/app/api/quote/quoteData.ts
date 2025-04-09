import { QuoteAPI } from "headless-api-wrapper-types";

export const quoteData: QuoteAPI.QuoteListResponse = {
    status: "success",
    message: "ok",
    data: {
      items: [
        {
          itemId: 25,
          quoteId: "11",
          price: "$52",
          qty: 2,
          rowTotal: "$104",
          name: "Radiant Tee",
          image: "https://dev-headless-magento.printxpand.net/media/catalog/product/m/e/men_s_t-shirts_2024-5-6_13-26-14.jpg",
          options: [
            {
              optionId: "9",
              value: "test",
              title: "Text Field CO",
              optionType: "custom",
              optionValue: "custom text"
            },
            {
              optionId: "10",
              value: "multiselect1, multiselect2",
              title: "Multiselect CO",
              optionType: "custom",
              optionValue: "custom text"
            }
          ],
          attributes: [
            {
              label: "Size",
              value: "XS",
              optionId: "137",
              optionValue: 169
            },
            {
              label: "Color",
              value: "Red",
              optionId: "138",
              optionValue: 170
            }
          ],
          sku: "MH07",
          urlKey: "hero-hoodie"
        },
        {
          itemId: 26,
          quoteId: "11",
          price: "$75",
          qty: 1,
          rowTotal: "$75",
          name: "Push It Messenger Bag",
          image: "https://dev-headless-magento.printxpand.net/media/catalog/product/6/1/61tqwnsyqjl._sx522_-removebg-preview_1.png",
          options: [],
          attributes: [
            {
              label: "Color",
              value: "Gray",
              optionId: "139",
              optionValue: 171
            }
          ],
          sku: "24-MB01",
          urlKey: "push-it-messenger-bag"
        },
        {
          itemId: 27,
          quoteId: "13",
          price: "$35",
          qty: 3,
          rowTotal: "$105",
          name: "Argus All-Weather Tank",
          image: "https://dev-headless-magento.printxpand.net/media/catalog/product/m/e/men_s_t-shirts_2024-5-6_13-29-13.jpg",
          options: [
            {
              optionId: "12",
              value: "custom text",
              title: "Custom Message",
              optionType: "custom",
              optionValue: "custom text"
            }
          ],
          attributes: [
            {
              label: "Size",
              value: "M",
              optionId: "140",
              optionValue: 172
            },
            {
              label: "Color",
              value: "Green",
              optionId: "141",
              optionValue: 173
            }
          ],
          sku: "WT09",
          urlKey: "argus-all-weather-tank"
        }
      ],
      quoteCount: 3
    }
  };
  