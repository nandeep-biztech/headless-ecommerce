"use client";

import Image from "next/image";
import ProductListingBreadcrumb from "@/components/ProductListing/ProductListingBreadcrumb";
import ProductListAppliedFilter from "@/components/ProductListing/ProductListAppliedFilter";
import ProductListTrendingCategories from "@/components/ProductListing/ProductListTrendingCategories";
import ProductListingFilterAttributeList from "@/components/ProductListing/ProductListingFilterAttributeList";
import ProductListingViewSelection from "@/components/ProductListing/ProductListingViewSelection";
import ProductListingSortingOptions from "@/components/ProductListing/ProductListingSortingOptions";
import { useState } from "react";
import * as RadioGroup from "@radix-ui/react-radio-group";
import ProductListContent from "@/components/ProductListing/ProductListContent";

const CategoryPage = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const appliedFilters = [
    {
      type: "Price",
      value: "$20 — $940",
    },
    {
      type: "Discount",
      value: "50% and above",
    },
  ];

  const trendingCategories = [
    {
      id: 20,
      parent_id: 2,
      name: "Women",
      is_active: true,
      position: 2,
      level: 2,
      product_count: 75,
      children_data: [
        {
          id: 21,
          parent_id: 20,
          name: "Tops",
          is_active: true,
          position: 1,
          level: 3,
          product_count: 50,
          children_data: [
            {
              id: 23,
              parent_id: 21,
              name: "Jackets",
              is_active: true,
              position: 1,
              level: 4,
              product_count: 12,
              children_data: [],
            },
            {
              id: 24,
              parent_id: 21,
              name: "Hoodies & Sweatshirts",
              is_active: true,
              position: 2,
              level: 4,
              product_count: 12,
              children_data: [
                {
                  id: 22,
                  parent_id: 20,
                  name: "Bottoms",
                  is_active: true,
                  position: 2,
                  level: 3,
                  product_count: 25,
                  children_data: [
                    {
                      id: 27,
                      parent_id: 22,
                      name: "Pants",
                      is_active: true,
                      position: 1,
                      level: 4,
                      product_count: 13,
                      children_data: [],
                    },
                    {
                      id: 28,
                      parent_id: 22,
                      name: "Shorts",
                      is_active: true,
                      position: 2,
                      level: 4,
                      product_count: 12,
                      children_data: [],
                    },
                  ],
                },
              ],
            },
            {
              id: 25,
              parent_id: 21,
              name: "Tees",
              is_active: true,
              position: 3,
              level: 4,
              product_count: 12,
              children_data: [],
            },
            {
              id: 26,
              parent_id: 21,
              name: "Bras & Tanks",
              is_active: true,
              position: 4,
              level: 4,
              product_count: 14,
              children_data: [],
            },
          ],
        },
      ],
    },
  ];

  const filterSections = [
    {
      id: 83,
      label: "Color",
      type: "swatch_visual" as const,
      options: [
        {
          id: 1,
          label: "Red",
          value: "#FF0000",
          product_count: 2,
        },
        {
          id: 2,
          label: "Blue",
          value: "#0000FF",
          product_count: 2,
        },
      ],
    },
    {
      id: 85,
      label: "Color_Text",
      type: "text_swatch" as const,
      options: [
        {
          id: 1,
          label: "Red",
          value: "Red",
          product_count: 2,
        },
        {
          id: 2,
          label: "Blue",
          value: "Blue",
          product_count: 2,
        },
      ],
    },
    {
      id: 84,
      label: "Size",
      type: "select" as const, //dropdown
      options: [
        {
          id: 3,
          label: "Small",
          product_count: 2,
        },
        {
          id: 4,
          label: "Medium",
          product_count: 2,
        },
      ],
    },
    {
      label: "Price",
      type: "range-slider" as const,
      min: 70,
      max: 500,
    },
  ];

  const sortingOptions = [
    {
      name: "Price: Low to High",
      key: "price-low-to-high",
    },
    {
      name: "Price: High to Low",
      key: "price-high-to-low",
    },
    {
      name: "Name: A-Z",
      key: "name-a-z",
    },
  ];

  const localization = {
    shopNow: "Shop Now",
    addToWishlist: "Add to Wishlist",
  };

  const products = [
    {
      id: 1,
      sku: "24-MB01",
      name: "Joust Duffle Bag",
      attribute_set_id: 15,
      price: 34,
      status: 1,
      visibility: 4,
      type_id: "simple",
      created_at: "2024-11-21 12:07:47",
      updated_at: "2024-11-29 08:51:35",
      product_links: [
        {
          sku: "24-MB01",
          link_type: "crosssell",
          linked_product_sku: "24-UG01",
          linked_product_type: "simple",
          position: 3,
        },
        {
          sku: "24-MB01",
          link_type: "crosssell",
          linked_product_sku: "24-WG083-blue",
          linked_product_type: "simple",
          position: 2,
        },
        {
          sku: "24-MB01",
          link_type: "crosssell",
          linked_product_sku: "24-WG086",
          linked_product_type: "simple",
          position: 1,
        },
        {
          sku: "24-MB01",
          link_type: "crosssell",
          linked_product_sku: "24-WG085_Group",
          linked_product_type: "grouped",
          position: 4,
        },
        {
          sku: "24-MB01",
          link_type: "upsell",
          linked_product_sku: "24-MB03",
          linked_product_type: "simple",
          position: 2,
        },
        {
          sku: "24-MB01",
          link_type: "upsell",
          linked_product_sku: "24-MB05",
          linked_product_type: "simple",
          position: 3,
        },
        {
          sku: "24-MB01",
          link_type: "upsell",
          linked_product_sku: "24-MB06",
          linked_product_type: "simple",
          position: 4,
        },
        {
          sku: "24-MB01",
          link_type: "upsell",
          linked_product_sku: "24-MB02",
          linked_product_type: "simple",
          position: 1,
        },
        {
          sku: "24-MB01",
          link_type: "upsell",
          linked_product_sku: "24-UB02",
          linked_product_type: "simple",
          position: 5,
        },
        {
          sku: "24-MB01",
          link_type: "upsell",
          linked_product_sku: "24-WB03",
          linked_product_type: "simple",
          position: 6,
        },
        {
          sku: "24-MB01",
          link_type: "upsell",
          linked_product_sku: "24-WB07",
          linked_product_type: "simple",
          position: 8,
        },
        {
          sku: "24-MB01",
          link_type: "upsell",
          linked_product_sku: "24-WB04",
          linked_product_type: "simple",
          position: 7,
        },
      ],
      options: [],
      media_gallery_entries: [
        {
          id: 3424,
          media_type: "image",
          label: null,
          position: 1,
          disabled: false,
          types: ["image", "small_image", "thumbnail"],
          file: "/w/b/wb03-purple-0.jpeg",
          url: "http://dev.headless-magento.com/media/catalog/product/w/b/wb03-purple-0.jpeg",
        },
      ],
      tier_prices: [],
      custom_attributes: {
        image: "/w/b/wb03-purple-0.jpeg",
        small_image: "/w/b/wb03-purple-0.jpeg",
        thumbnail: "/w/b/wb03-purple-0.jpeg",
        options_container: "container1",
        gift_message_available: "0",
        msrp_display_actual_price_type: "0",
        url_key: "joust-duffle-bag",
        required_options: "0",
        has_options: "0",
        tax_class_id: "0",
        category_ids: ["3", "4"],
        description:
          '<div data-content-type="html" data-appearance="default" data-element="main">&lt;p&gt;The sporty Joust Duffle Bag can\'t be beat - not in the gym, not on the luggage carousel, not anywhere. Big enough to haul a basketball or soccer ball and some sneakers with plenty of room to spare, it\'s ideal for athletes with places to go.&lt;p&gt;\r\n&lt;ul&gt;\r\n&lt;li&gt;Dual top handles.&lt;/li&gt;\r\n&lt;li&gt;Adjustable shoulder strap.&lt;/li&gt;\r\n&lt;li&gt;Full-length zipper.&lt;/li&gt;\r\n&lt;li&gt;L 29" x W 13" x H 11".&lt;/li&gt;\r\n&lt;/ul&gt;</div>',
        popular_products: "1",
        trending_products: "0",
        branded_products: "0",
        eco_collection: "0",
        performance_fabric: "0",
        erin_recommends: "0",
        new: true,
        sale: true,
      },
      weight: 0,
      stock_item: {
        qty: 100,
        is_in_stock: true,
        min_sale_qty: 1,
        max_sale_qty: 10000,
        qty_increments: true,
        backorders: true,
        notify_stock_qty: 1,
      },
      category_links: [
        {
          category_id: "3",
          position: "4",
          parent_id: "2",
          category_name: "Gear",
          url_key: "gear",
          is_active: "1",
          is_anchor: "0",
          include_in_menu: "1",
        },
        {
          category_id: "4",
          position: "1",
          parent_id: "3",
          category_name: "Bags",
          url_key: "bags",
          is_active: "1",
          is_anchor: "1",
          include_in_menu: "1",
        },
      ],
      media_detail: [
        {
          url: "http://dev.headless-magento.com/media/catalog/product/w/b/wb03-purple-0.jpeg",
          position: "1",
          alt: null,
          patch: "/w/b/wb03-purple-0.jpeg",
        },
      ],
      website_ids: [1],
      final_price: 34,
      review_count: 2,
      rating: 2.5,
    },
    {
      id: 12,
      sku: "24-WB03",
      name: "Driven Backpack",
      attribute_set_id: 15,
      price: 36,
      status: 1,
      visibility: 4,
      type_id: "simple",
      created_at: "2024-11-21 12:07:48",
      updated_at: "2024-11-27 13:19:37",
      product_links: [
        {
          sku: "24-WB03",
          link_type: "crosssell",
          linked_product_sku: "24-WG084",
          linked_product_type: "simple",
          position: 2,
        },
        {
          sku: "24-WB03",
          link_type: "crosssell",
          linked_product_sku: "24-UG03",
          linked_product_type: "simple",
          position: 1,
        },
        {
          sku: "24-WB03",
          link_type: "crosssell",
          linked_product_sku: "24-WG085",
          linked_product_type: "simple",
          position: 4,
        },
        {
          sku: "24-WB03",
          link_type: "crosssell",
          linked_product_sku: "24-WG087",
          linked_product_type: "simple",
          position: 3,
        },
        {
          sku: "24-WB03",
          link_type: "upsell",
          linked_product_sku: "24-MB03",
          linked_product_type: "simple",
          position: 2,
        },
        {
          sku: "24-WB03",
          link_type: "upsell",
          linked_product_sku: "24-MB05",
          linked_product_type: "simple",
          position: 3,
        },
        {
          sku: "24-WB03",
          link_type: "upsell",
          linked_product_sku: "24-MB06",
          linked_product_type: "simple",
          position: 4,
        },
        {
          sku: "24-WB03",
          link_type: "upsell",
          linked_product_sku: "24-MB02",
          linked_product_type: "simple",
          position: 1,
        },
        {
          sku: "24-WB03",
          link_type: "upsell",
          linked_product_sku: "24-UB02",
          linked_product_type: "simple",
          position: 5,
        },
        {
          sku: "24-WB03",
          link_type: "upsell",
          linked_product_sku: "24-WB07",
          linked_product_type: "simple",
          position: 7,
        },
        {
          sku: "24-WB03",
          link_type: "upsell",
          linked_product_sku: "24-WB04",
          linked_product_type: "simple",
          position: 6,
        },
      ],
      options: [],
      media_gallery_entries: [
        {
          id: 16,
          media_type: "image",
          label: "Image",
          position: 1,
          disabled: false,
          types: ["image", "small_image", "thumbnail"],
          file: "/w/b/wb03-purple-0.jpg",
          url: "http://dev.headless-magento.com/media/catalog/product/w/b/wb03-purple-0.jpg",
        },
      ],
      tier_prices: [],
      custom_attributes: {
        image: "/w/b/wb03-purple-0.jpg",
        small_image: "/w/b/wb03-purple-0.jpg",
        thumbnail: "/w/b/wb03-purple-0.jpg",
        options_container: "container2",
        gift_message_available: "0",
        msrp_display_actual_price_type: "0",
        url_key: "driven-backpack",
        required_options: "0",
        has_options: "0",
        image_label: "Image",
        small_image_label: "Image",
        thumbnail_label: "Image",
        tax_class_id: "2",
        category_ids: ["3", "4"],
        description:
          "<p>School books, camp gear and yoga clothes get along just fine in the all-purpose Driven Backpack. Crafted with tough polyester ripstop fabric, it's outfitted with rubberized end panels and padded, adjustable shoulder straps. The roomy main compartment features molded foam pockets that host everything you need.</p>\r\n<ul>\r\n<li>Large main and small zip compartments.</li>\r\n<li>Adjustable, padded straps.</li>\r\n<li>Interior foam pockets.</li>\r\n<li>Exterior zip compartment.</li>\r\n<li>Left sport bottle pocket.</li>\r\n<li>Survival gear sold separately.</li>\r\n</ul>",
        popular_products: "1",
        trending_products: "0",
        branded_products: "0",
        activity: "11,20,8",
        style_bags: "24,28,29",
        material: "36,37,38",
        strap_bags: "61,64,65",
        features_bags: "71,72,75,78",
        eco_collection: "0",
        performance_fabric: "0",
        erin_recommends: "0",
        new: false,
        sale: false,
      },
      weight: 0,
      stock_item: {
        qty: 100,
        is_in_stock: true,
        min_sale_qty: 1,
        max_sale_qty: 10000,
        qty_increments: true,
        backorders: true,
        notify_stock_qty: 1,
      },
      category_links: [
        {
          category_id: "3",
          position: "4",
          parent_id: "2",
          category_name: "Gear",
          url_key: "gear",
          is_active: "1",
          is_anchor: "0",
          include_in_menu: "1",
        },
        {
          category_id: "4",
          position: "1",
          parent_id: "3",
          category_name: "Bags",
          url_key: "bags",
          is_active: "1",
          is_anchor: "1",
          include_in_menu: "1",
        },
      ],
      media_detail: [
        {
          url: "http://dev.headless-magento.com/media/catalog/product/w/b/wb03-purple-0.jpg",
          position: "1",
          alt: "Image",
          patch: "/w/b/wb03-purple-0.jpg",
        },
      ],
      website_ids: [1],
      final_price: 36,
      review_count: 2,
      rating: 4.5,
    },
    {
      id: 13,
      sku: "24-WB07",
      name: "Overnight Duffle",
      attribute_set_id: 15,
      price: 45,
      status: 1,
      visibility: 4,
      type_id: "simple",
      created_at: "2024-11-21 12:07:48",
      updated_at: "2024-11-27 13:15:54",
      product_links: [
        {
          sku: "24-WB07",
          link_type: "crosssell",
          linked_product_sku: "24-UG06",
          linked_product_type: "simple",
          position: 3,
        },
        {
          sku: "24-WB07",
          link_type: "crosssell",
          linked_product_sku: "24-UG02",
          linked_product_type: "simple",
          position: 4,
        },
        {
          sku: "24-WB07",
          link_type: "crosssell",
          linked_product_sku: "24-WG083-blue",
          linked_product_type: "simple",
          position: 2,
        },
        {
          sku: "24-WB07",
          link_type: "crosssell",
          linked_product_sku: "24-WG085_Group",
          linked_product_type: "grouped",
          position: 1,
        },
        {
          sku: "24-WB07",
          link_type: "upsell",
          linked_product_sku: "24-MB02",
          linked_product_type: "simple",
          position: 1,
        },
        {
          sku: "24-WB07",
          link_type: "upsell",
          linked_product_sku: "24-UB02",
          linked_product_type: "simple",
          position: 2,
        },
      ],
      options: [],
      media_gallery_entries: [
        {
          id: 17,
          media_type: "image",
          label: "Image",
          position: 1,
          disabled: false,
          types: ["image", "small_image", "thumbnail"],
          file: "/w/b/wb07-brown-0.jpg",
          url: "http://dev.headless-magento.com/media/catalog/product/w/b/wb07-brown-0.jpg",
        },
      ],
      tier_prices: [],
      custom_attributes: {
        image: "/w/b/wb07-brown-0.jpg",
        small_image: "/w/b/wb07-brown-0.jpg",
        thumbnail: "/w/b/wb07-brown-0.jpg",
        options_container: "container2",
        gift_message_available: "0",
        msrp_display_actual_price_type: "0",
        url_key: "overnight-duffle",
        required_options: "0",
        has_options: "0",
        image_label: "Image",
        small_image_label: "Image",
        thumbnail_label: "Image",
        tax_class_id: "2",
        category_ids: ["3", "7", "4", "8"],
        description:
          '<p>For long weekends away, camping outings and business trips, the Overnight Duffle can\'t be beat. The dual handles make it a cinch to carry, while the durable waterproof exterior helps you worry less about the weather. With multiple organizational pockets inside and out, it\'s the perfect travel companion.</p>\r\n<ul>\r\n<li>Dual top handles.</li>\r\n<li>W 15" x H 15" x D 9".</li>\r\n</ul>',
        popular_products: "1",
        trending_products: "0",
        branded_products: "0",
        activity: "19,22",
        style_bags: "26",
        material: "35,37,38",
        strap_bags: "64",
        features_bags: "74,79",
        eco_collection: "0",
        performance_fabric: "0",
        erin_recommends: "0",
        new: true,
        sale: false,
      },
      weight: 0,
      stock_item: {
        qty: 100,
        is_in_stock: true,
        min_sale_qty: 1,
        max_sale_qty: 10000,
        qty_increments: true,
        backorders: true,
        notify_stock_qty: 1,
      },
      category_links: [
        {
          category_id: "3",
          position: "4",
          parent_id: "2",
          category_name: "Gear",
          url_key: "gear",
          is_active: "1",
          is_anchor: "0",
          include_in_menu: "1",
        },
        {
          category_id: "4",
          position: "1",
          parent_id: "3",
          category_name: "Bags",
          url_key: "bags",
          is_active: "1",
          is_anchor: "1",
          include_in_menu: "1",
        },
        {
          category_id: "7",
          position: "5",
          parent_id: "2",
          category_name: "Collections",
          url_key: "collections",
          is_active: "0",
          is_anchor: "0",
          include_in_menu: "0",
        },
        {
          category_id: "8",
          position: "1",
          parent_id: "7",
          category_name: "New Luma Yoga Collection",
          url_key: "yoga-new",
          is_active: "1",
          is_anchor: "1",
          include_in_menu: "0",
        },
      ],
      media_detail: [
        {
          url: "http://dev.headless-magento.com/media/catalog/product/w/b/wb07-brown-0.jpg",
          position: "1",
          alt: "Image",
          patch: "/w/b/wb07-brown-0.jpg",
        },
      ],
      website_ids: [1],
      final_price: 45,
      review_count: 3,
      rating: 3,
    },
    {
      id: 15,
      sku: "24-UG06",
      name: "Affirm Water Bottle ",
      attribute_set_id: 11,
      price: 7,
      status: 1,
      visibility: 4,
      type_id: "simple",
      created_at: "2024-11-21 12:07:48",
      updated_at: "2024-11-27 13:19:55",
      product_links: [
        {
          sku: "24-UG06",
          link_type: "related",
          linked_product_sku: "24-UG07",
          linked_product_type: "simple",
          position: 4,
        },
        {
          sku: "24-UG06",
          link_type: "related",
          linked_product_sku: "24-UG04",
          linked_product_type: "simple",
          position: 1,
        },
        {
          sku: "24-UG06",
          link_type: "related",
          linked_product_sku: "24-WG083-blue",
          linked_product_type: "simple",
          position: 3,
        },
        {
          sku: "24-UG06",
          link_type: "related",
          linked_product_sku: "24-WG086",
          linked_product_type: "simple",
          position: 2,
        },
        {
          sku: "24-UG06",
          link_type: "crosssell",
          linked_product_sku: "24-UG07",
          linked_product_type: "simple",
          position: 3,
        },
        {
          sku: "24-UG06",
          link_type: "crosssell",
          linked_product_sku: "24-UG03",
          linked_product_type: "simple",
          position: 4,
        },
        {
          sku: "24-UG06",
          link_type: "crosssell",
          linked_product_sku: "24-WG087",
          linked_product_type: "simple",
          position: 2,
        },
        {
          sku: "24-UG06",
          link_type: "crosssell",
          linked_product_sku: "24-WG080",
          linked_product_type: "bundle",
          position: 1,
        },
      ],
      options: [],
      media_gallery_entries: [
        {
          id: 19,
          media_type: "image",
          label: "Image",
          position: 1,
          disabled: false,
          types: ["image", "small_image", "thumbnail"],
          file: "/u/g/ug06-lb-0.jpg",
          url: "http://dev.headless-magento.com/media/catalog/product/u/g/ug06-lb-0.jpg",
        },
      ],
      tier_prices: [],
      custom_attributes: {
        image: "/u/g/ug06-lb-0.jpg",
        small_image: "/u/g/ug06-lb-0.jpg",
        thumbnail: "/u/g/ug06-lb-0.jpg",
        options_container: "container1",
        gift_message_available: "0",
        msrp_display_actual_price_type: "0",
        url_key: "affirm-water-bottle",
        required_options: "0",
        has_options: "0",
        image_label: "Image",
        small_image_label: "Image",
        thumbnail_label: "Image",
        tax_class_id: "0",
        category_ids: ["3", "5"],
        description:
          "<p>You'll stay hydrated with ease with the Affirm Water Bottle by your side or in hand. Measurements on the outside help you keep track of how much you're drinking, while the screw-top lid prevents spills. A metal carabiner clip allows you to attach it to the outside of a backpack or bag for easy access.</p>\r\n<ul>\r\n<li>Made of plastic.</li>\r\n<li>Grooved sides for an easy grip.</li>\r\n</ul>",
        popular_products: "1",
        trending_products: "0",
        branded_products: "0",
        material: "44",
        eco_collection: "0",
        performance_fabric: "0",
        erin_recommends: "0",
        new: false,
        sale: false,
      },
      weight: 0,
      stock_item: {
        qty: 100,
        is_in_stock: true,
        min_sale_qty: 1,
        max_sale_qty: 10000,
        qty_increments: true,
        backorders: true,
        notify_stock_qty: 1,
      },
      category_links: [
        {
          category_id: "3",
          position: "4",
          parent_id: "2",
          category_name: "Gear",
          url_key: "gear",
          is_active: "1",
          is_anchor: "0",
          include_in_menu: "1",
        },
        {
          category_id: "5",
          position: "2",
          parent_id: "3",
          category_name: "Fitness Equipment",
          url_key: "fitness-equipment",
          is_active: "1",
          is_anchor: "1",
          include_in_menu: "1",
        },
      ],
      media_detail: [
        {
          url: "http://dev.headless-magento.com/media/catalog/product/u/g/ug06-lb-0.jpg",
          position: "1",
          alt: "Image",
          patch: "/u/g/ug06-lb-0.jpg",
        },
      ],
      website_ids: [1],
      final_price: 7,
      review_count: 1,
      rating: 3,
    },
    {
      id: 20,
      sku: "24-UG01",
      name: "Quest Lumaflex&trade; Band",
      attribute_set_id: 11,
      price: 19,
      status: 1,
      visibility: 4,
      type_id: "simple",
      created_at: "2024-11-21 12:07:48",
      updated_at: "2024-11-27 13:17:30",
      product_links: [
        {
          sku: "24-UG01",
          link_type: "related",
          linked_product_sku: "24-UG04",
          linked_product_type: "simple",
          position: 2,
        },
        {
          sku: "24-UG01",
          link_type: "related",
          linked_product_sku: "24-UG05",
          linked_product_type: "simple",
          position: 4,
        },
        {
          sku: "24-UG01",
          link_type: "related",
          linked_product_sku: "24-WG082-pink",
          linked_product_type: "simple",
          position: 3,
        },
        {
          sku: "24-UG01",
          link_type: "related",
          linked_product_sku: "24-WG086",
          linked_product_type: "simple",
          position: 1,
        },
        {
          sku: "24-UG01",
          link_type: "crosssell",
          linked_product_sku: "24-UG06",
          linked_product_type: "simple",
          position: 2,
        },
        {
          sku: "24-UG01",
          link_type: "crosssell",
          linked_product_sku: "24-WG088",
          linked_product_type: "simple",
          position: 4,
        },
        {
          sku: "24-UG01",
          link_type: "crosssell",
          linked_product_sku: "24-WG081-gray",
          linked_product_type: "simple",
          position: 1,
        },
        {
          sku: "24-UG01",
          link_type: "crosssell",
          linked_product_sku: "24-WG080",
          linked_product_type: "bundle",
          position: 3,
        },
      ],
      options: [],
      media_gallery_entries: [
        {
          id: 25,
          media_type: "image",
          label: "Image",
          position: 1,
          disabled: false,
          types: ["image", "small_image", "thumbnail"],
          file: "/u/g/ug01-bk-0.jpg",
          url: "http://dev.headless-magento.com/media/catalog/product/u/g/ug01-bk-0.jpg",
        },
      ],
      tier_prices: [],
      custom_attributes: {
        image: "/u/g/ug01-bk-0.jpg",
        small_image: "/u/g/ug01-bk-0.jpg",
        thumbnail: "/u/g/ug01-bk-0.jpg",
        options_container: "container2",
        gift_message_available: "0",
        msrp_display_actual_price_type: "0",
        url_key: "quest-lumaflex-trade-band",
        required_options: "0",
        has_options: "0",
        image_label: "Image",
        small_image_label: "Image",
        thumbnail_label: "Image",
        tax_class_id: "2",
        category_ids: ["3", "5"],
        description:
          '<p>From leg extensions and standing squats to a full range of floor routines, the Quest Strength Band brings your own personal gym with you everywhere you go. Designed to add extra resistance to any training session, this strength band helps you tone and define your muscles. You\'ll love the extra comfort of its grippy handles and adjustable design.</p>\r\n<ul>\r\n<li>Adjusts from 30" to 55".\r\n<li>Grippy comfort handles.\r\n<li>Stretchy rubber construction.\r\n</ul>',
        popular_products: "1",
        trending_products: "0",
        branded_products: "0",
        activity: "11",
        material: "35,44,45",
        gender: "80,81,84",
        category_gear: "85,87",
        eco_collection: "0",
        performance_fabric: "0",
        erin_recommends: "0",
        new: false,
        sale: false,
      },
      weight: 0,
      stock_item: {
        qty: 100,
        is_in_stock: true,
        min_sale_qty: 1,
        max_sale_qty: 10000,
        qty_increments: true,
        backorders: true,
        notify_stock_qty: 1,
      },
      category_links: [
        {
          category_id: "3",
          position: "4",
          parent_id: "2",
          category_name: "Gear",
          url_key: "gear",
          is_active: "1",
          is_anchor: "0",
          include_in_menu: "1",
        },
        {
          category_id: "5",
          position: "2",
          parent_id: "3",
          category_name: "Fitness Equipment",
          url_key: "fitness-equipment",
          is_active: "1",
          is_anchor: "1",
          include_in_menu: "1",
        },
      ],
      media_detail: [
        {
          url: "http://dev.headless-magento.com/media/catalog/product/u/g/ug01-bk-0.jpg",
          position: "1",
          alt: "Image",
          patch: "/u/g/ug01-bk-0.jpg",
        },
      ],
      website_ids: [1],
      final_price: 19,
      review_count: 3,
      rating: 3.35,
    },
    {
      id: 22,
      sku: "24-WG088",
      name: "Sprite Foam Roller",
      attribute_set_id: 11,
      price: 19,
      status: 1,
      visibility: 4,
      type_id: "simple",
      created_at: "2024-11-21 12:07:48",
      updated_at: "2024-11-27 13:20:15",
      product_links: [
        {
          sku: "24-WG088",
          link_type: "related",
          linked_product_sku: "24-UG02",
          linked_product_type: "simple",
          position: 4,
        },
        {
          sku: "24-WG088",
          link_type: "related",
          linked_product_sku: "24-UG01",
          linked_product_type: "simple",
          position: 1,
        },
        {
          sku: "24-WG088",
          link_type: "related",
          linked_product_sku: "24-UG03",
          linked_product_type: "simple",
          position: 2,
        },
        {
          sku: "24-WG088",
          link_type: "related",
          linked_product_sku: "24-WG080",
          linked_product_type: "bundle",
          position: 3,
        },
        {
          sku: "24-WG088",
          link_type: "crosssell",
          linked_product_sku: "24-UG06",
          linked_product_type: "simple",
          position: 4,
        },
        {
          sku: "24-WG088",
          link_type: "crosssell",
          linked_product_sku: "24-UG01",
          linked_product_type: "simple",
          position: 2,
        },
        {
          sku: "24-WG088",
          link_type: "crosssell",
          linked_product_sku: "24-UG03",
          linked_product_type: "simple",
          position: 1,
        },
        {
          sku: "24-WG088",
          link_type: "crosssell",
          linked_product_sku: "24-WG085_Group",
          linked_product_type: "grouped",
          position: 3,
        },
      ],
      options: [],
      media_gallery_entries: [
        {
          id: 27,
          media_type: "image",
          label: "Image",
          position: 1,
          disabled: false,
          types: ["image", "small_image", "thumbnail"],
          file: "/l/u/luma-foam-roller.jpg",
          url: "http://dev.headless-magento.com/media/catalog/product/l/u/luma-foam-roller.jpg",
        },
      ],
      tier_prices: [],
      custom_attributes: {
        image: "/l/u/luma-foam-roller.jpg",
        small_image: "/l/u/luma-foam-roller.jpg",
        thumbnail: "/l/u/luma-foam-roller.jpg",
        options_container: "container2",
        gift_message_available: "0",
        msrp_display_actual_price_type: "0",
        url_key: "sprite-foam-roller",
        required_options: "0",
        has_options: "0",
        image_label: "Image",
        small_image_label: "Image",
        thumbnail_label: "Image",
        tax_class_id: "2",
        category_ids: ["3", "5"],
        description:
          "<p>It hurts so good to use the Sprite Foam Roller on achy, tired muscles for myofascial massage therapy. Or you can add this fundamental piece to your Pilates and yoga accouterment, or apply towards core stability, strengthening and balance exercise. </p>\r\n<ul>\r\n<li>6'' wide by 12'' long.</li>\r\n<li>Safe for myofascial release.</li>\r\n<li>EPP or PE foam options.</li>\r\n<li>Solid, dense, closed-cell foam.</li>\r\n</ul>",
        popular_products: "1",
        trending_products: "0",
        branded_products: "0",
        activity: "8,11",
        material: "42",
        gender: "80,81,84",
        category_gear: "87",
        eco_collection: "0",
        performance_fabric: "0",
        erin_recommends: "0",
        new: false,
        sale: false,
      },
      weight: 0,
      stock_item: {
        qty: 100,
        is_in_stock: true,
        min_sale_qty: 1,
        max_sale_qty: 10000,
        qty_increments: true,
        backorders: true,
        notify_stock_qty: 1,
      },
      category_links: [
        {
          category_id: "3",
          position: "4",
          parent_id: "2",
          category_name: "Gear",
          url_key: "gear",
          is_active: "1",
          is_anchor: "0",
          include_in_menu: "1",
        },
        {
          category_id: "5",
          position: "2",
          parent_id: "3",
          category_name: "Fitness Equipment",
          url_key: "fitness-equipment",
          is_active: "1",
          is_anchor: "1",
          include_in_menu: "1",
        },
      ],
      media_detail: [
        {
          url: "http://dev.headless-magento.com/media/catalog/product/l/u/luma-foam-roller.jpg",
          position: "1",
          alt: "Image",
          patch: "/l/u/luma-foam-roller.jpg",
        },
      ],
      website_ids: [1],
      final_price: 19,
      review_count: 0,
      rating: 0,
    },
    {
      id: 39,
      sku: "24-MG05",
      name: "Cruise Dual Analog Watch",
      attribute_set_id: 11,
      price: 55,
      status: 1,
      visibility: 4,
      type_id: "simple",
      created_at: "2024-11-21 12:07:49",
      updated_at: "2024-11-27 13:18:07",
      product_links: [],
      options: [],
      media_gallery_entries: [
        {
          id: 44,
          media_type: "image",
          label: "Image",
          position: 1,
          disabled: false,
          types: ["image", "small_image", "thumbnail"],
          file: "/m/g/mg05-br-0.jpg",
          url: "http://dev.headless-magento.com/media/catalog/product/m/g/mg05-br-0.jpg",
        },
      ],
      tier_prices: [],
      custom_attributes: {
        image: "/m/g/mg05-br-0.jpg",
        small_image: "/m/g/mg05-br-0.jpg",
        thumbnail: "/m/g/mg05-br-0.jpg",
        options_container: "container2",
        gift_message_available: "0",
        msrp_display_actual_price_type: "0",
        url_key: "cruise-dual-analog-watch",
        required_options: "0",
        has_options: "0",
        image_label: "Image",
        small_image_label: "Image",
        thumbnail_label: "Image",
        tax_class_id: "2",
        category_ids: ["3", "7", "6", "8"],
        description:
          "<p>Whether you're traveling or wish you were, you'll never let time zones perplex you again with the Cruise Dual Analog Watch. The thick, adjustable band promises a comfortable, personalized fit to this classy, modern time piece.</p>\r\n<ul>\r\n<li>Two dials.</li>\r\n<li>Stainless steel case.</li>\r\n<li>Adjustable leather band.</li>\r\n</ul>",
        popular_products: "1",
        trending_products: "0",
        branded_products: "0",
        activity: "9",
        material: "35,44",
        gender: "80",
        category_gear: "86,88,90",
        eco_collection: "0",
        performance_fabric: "0",
        erin_recommends: "0",
        new: true,
        sale: false,
      },
      weight: 0,
      stock_item: {
        qty: 100,
        is_in_stock: true,
        min_sale_qty: 1,
        max_sale_qty: 10000,
        qty_increments: true,
        backorders: true,
        notify_stock_qty: 1,
      },
      category_links: [
        {
          category_id: "3",
          position: "4",
          parent_id: "2",
          category_name: "Gear",
          url_key: "gear",
          is_active: "1",
          is_anchor: "0",
          include_in_menu: "1",
        },
        {
          category_id: "6",
          position: "3",
          parent_id: "3",
          category_name: "Watches",
          url_key: "watches",
          is_active: "1",
          is_anchor: "1",
          include_in_menu: "1",
        },
        {
          category_id: "7",
          position: "5",
          parent_id: "2",
          category_name: "Collections",
          url_key: "collections",
          is_active: "0",
          is_anchor: "0",
          include_in_menu: "0",
        },
        {
          category_id: "8",
          position: "1",
          parent_id: "7",
          category_name: "New Luma Yoga Collection",
          url_key: "yoga-new",
          is_active: "1",
          is_anchor: "1",
          include_in_menu: "0",
        },
      ],
      media_detail: [
        {
          url: "http://dev.headless-magento.com/media/catalog/product/m/g/mg05-br-0.jpg",
          position: "1",
          alt: "Image",
          patch: "/m/g/mg05-br-0.jpg",
        },
      ],
      website_ids: [1],
      final_price: 55,
      review_count: 4,
      rating: 3.25,
    },
  ];

  return (
    <>
      <ProductListingBreadcrumb />
      <section className="product-list pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <div className="mb-6 xl:mb-10 flex gap-x-3 max-[767px]:border max-[767px]:border-slate-900 max-[767px]:rounded-full max-[767px]:p-3 max-[767px]:justify-center">
            <button className="md:hidden" onClick={() => setIsFilterOpen(true)}>
              <Image
                src="/images/icons/filter.svg"
                title="filter"
                alt="filter"
                width="18"
                height="12"
              />
            </button>
            <h1 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium">
              Products Page Name
            </h1>
          </div>
          <div className="flex flex-wrap">
            <div
              className={`w-[300px] xl:w-[380px] 2xl:w-[415px] *:border-b *:mb-7 xl:*:mr-10 2xl:*:mr-20 *:pb-5 md:mr-8 max-[767px]:*:px-5 max-[767px]:overflow-x-auto max-[767px]:fixed max-[767px]:transform max-[767px]:top-0 max-[767px]:left-0 max-[767px]:bottom-0 max-[767px]:bg-white max-[767px]:z-[999] max-[767px]:transition-all max-[767px]:duration-300 max-[767px]:ease-in ${
                isFilterOpen
                  ? "max-[767px]:translate-x-0"
                  : "max-[767px]:-translate-x-full"
              }`}
            >
              <div className="flex justify-between items-center md:hidden !py-3">
                <p className="text-lg font-semibold">Filter</p>
                <button onClick={() => setIsFilterOpen(false)}>
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>
              <div>
                <h3 className="hidden md:block md:text-lg lg:text-2xl font-medium mb-3">
                  Now Shopping by
                </h3>
                <ProductListAppliedFilter filters={appliedFilters} />
              </div>

              <div>
                <h3 className="md:text-xl font-medium mb-4">
                  Trending Categories
                </h3>
                <ProductListTrendingCategories
                  categories={trendingCategories}
                />
              </div>
              <ProductListingFilterAttributeList
                filterSections={filterSections}
              />
              <div>
                <h3 className="md:text-xl font-medium mb-4">Discount:</h3>
                <RadioGroup.Root
                  className="flex flex-col gap-2"
                  defaultValue="option1"
                >
                  <RadioGroup.Item
                    value="option1"
                    title="50% and above"
                    className="inline-flex items-center cursor-pointer"
                  >
                    <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center">
                      <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <span className="md:text-lg ml-2">50% and above</span>
                  </RadioGroup.Item>

                  <RadioGroup.Item
                    value="option2"
                    title="60% and above"
                    className="inline-flex items-center cursor-pointer"
                  >
                    <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center">
                      <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <span className="md:text-lg ml-2">60% and above</span>
                  </RadioGroup.Item>

                  <RadioGroup.Item
                    value="option3"
                    title="70% and above"
                    className="inline-flex items-center cursor-pointer"
                  >
                    <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center">
                      <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <span className="md:text-lg ml-2">70% and above</span>
                  </RadioGroup.Item>
                  <RadioGroup.Item
                    value="option4"
                    title="80% and above"
                    className="inline-flex items-center cursor-pointer"
                  >
                    <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center">
                      <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <span className="md:text-lg ml-2">80% and above</span>
                  </RadioGroup.Item>
                </RadioGroup.Root>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between mb-7">
                <div className="flex items-center md:w-1/2">
                  <ProductListingViewSelection />
                  <p className="text-lightgray leading-6 border-l ps-3 ms-3 hidden lg:block">
                    Showing 1–9 of 23 results
                  </p>
                </div>
                <div className="md:w-1/2 flex lg:justify-end">
                  <ProductListingSortingOptions options={sortingOptions} />
                </div>
              </div>
              <ProductListContent
                isGridView={false}
                products={products}
                localization={localization}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CategoryPage;
