import { OrderAPI } from "headless-api-wrapper-types";
import { NextRequest } from "next/server";

// Static order details JSON
const orders: OrderAPI.OrderDetails[] = [
  {
    entityId: 1,
    orderId: "100000001",
    status: "Processing",
    createdAt: "2024-01-10 10:30:00",
    customerEmail: "customer@example.com",
    customerFirstname: "John",
    customerLastname: "Doe",
    orderSummary: {
      subtotal: "$89.00",
      subtotalInclTax: "$99.00",
      shippingAmount: "$10.00",
      shippingMethod: "Flat Rate - Fixed",
      shippingInclTaxAmount: "$11.50",
      grandTotal: "$105.50",
      grandTotalInclTax: "$105.50",
      taxDetails: {
        title: "US-MI-*-Rate 1, Rule12",
        value: "$80.23",
        appliedTax: [
          {
            percent: 8.25,
            title: "US-MI-*-Rate 1",
            taxAmount: "$17.30",
          },
          {
            percent: 10,
            title: "Rule12",
            taxAmount: "$17.30",
          },
        ],
      },
      discount: {
        title: "10% Off, 20% Off",
        amount: "$200.00",
      },
    },
    billingAddress: {
      firstname: "John",
      lastname: "Doe",
      street: ["123 Main St"],
      city: "New York",
      region: "NY",
      postcode: "10001",
      countryId: "US",
      telephone: "123-456-7890",
    },
    shippingAddress: {
      firstname: "John",
      lastname: "Doe",
      street: ["123 Main St"],
      city: "New York",
      region: "NY",
      postcode: "10001",
      countryId: "US",
      telephone: "123-456-7890",
    },
    paymentMethod: "Check/Money Order",
    items: [
      {
        itemId: 1,
        sku: "product-001",
        name: "Sample Product",
        qtyOrdered: 2,
        qtyInvoiced: 2,
        qtyShipped: 1,
        qtyRefunded: 0,
        price: "$49.50",
        priceInclTax: "$49.50",
        rowTotal: "$99.00",
        rowTotalInclTax: "$100.00",
        rowTotalWithDiscount: "$90.00",
        taxAmount: "$3.00",
        taxPercent: 10,
        discountAmount: "$10.00",
        discountPercent: 10,
        attributes: [
          {
            id: 1,
            label: "Color",
            value: "black",
          },
          {
            id: 2,
            label: "Size",
            value: "M",
          },
        ],
        customOptions: [
          {
            id: 1,
            label: "Neck Line",
            value: "Round",
          },
        ],
      },
      {
        itemId: 2,
        sku: "product-002",
        name: "Sample T-Shirt",
        qtyOrdered: 3,
        qtyInvoiced: 3,
        qtyShipped: 3,
        qtyRefunded: 0,
        price: "$19.99",
        priceInclTax: "$21.99",
        rowTotal: "$59.97",
        rowTotalInclTax: "$65.97",
        rowTotalWithDiscount: "$54.97",
        taxAmount: "$2.00",
        taxPercent: 10,
        discountAmount: "$5.00",
        discountPercent: 8.3,
        attributes: [
          {
            id: 3,
            label: "Color",
            value: "blue",
          },
          {
            id: 4,
            label: "Size",
            value: "L",
          },
        ],
        customOptions: [
          {
            id: 2,
            label: "Sleeve Type",
            value: "Short",
          },
        ],
      },
      {
        itemId: 3,
        sku: "product-003",
        name: "Sample Jacket",
        qtyOrdered: 1,
        qtyInvoiced: 1,
        qtyShipped: 1,
        qtyRefunded: 0,
        price: "$75.00",
        priceInclTax: "$80.00",
        rowTotal: "$75.00",
        rowTotalInclTax: "$80.00",
        rowTotalWithDiscount: "$70.00",
        taxAmount: "$5.00",
        taxPercent: 10,
        discountAmount: "$5.00",
        discountPercent: 6.7,
        attributes: [
          {
            id: 8,
            label: "Color",
            value: "gray",
          },
          {
            id: 9,
            label: "Size",
            value: "L",
          },
        ],
        customOptions: [
          {
            id: 5,
            label: "Material",
            value: "Leather",
          },
        ],
      },
    ],
    statusHistories: [
      {
        createdAt: "2024-01-10 10:30:00",
        status: "Processing",
        comment: "Order placed successfully.",
      },
    ],
  },
  {
    entityId: 2,
    orderId: "100000002",
    status: "Shipped",
    createdAt: "2024-02-01 14:15:00",
    customerEmail: "anothercustomer@example.com",
    customerFirstname: "Alice",
    customerLastname: "Smith",
    orderSummary: {
      subtotal: "$150.00",
      subtotalInclTax: "$160.00",
      shippingAmount: "$12.00",
      shippingMethod: "Express Shipping",
      shippingInclTaxAmount: "$13.50",
      grandTotal: "$173.50",
      grandTotalInclTax: "$173.50",
      taxDetails: {
        title: "US-CA-*-Rate 1, Rule15",
        value: "$20.00",
        appliedTax: [
          {
            percent: 8.25,
            title: "US-CA-*-Rate 1",
            taxAmount: "$12.00",
          },
          {
            percent: 10,
            title: "Rule15",
            taxAmount: "$8.00",
          },
        ],
      },
      discount: {
        title: "15% Off",
        amount: "$30.00",
      },
    },
    billingAddress: {
      firstname: "Alice",
      lastname: "Smith",
      street: ["456 Elm St"],
      city: "Los Angeles",
      region: "CA",
      postcode: "90001",
      countryId: "US",
      telephone: "987-654-3210",
    },
    shippingAddress: {
      firstname: "Alice",
      lastname: "Smith",
      street: ["456 Elm St"],
      city: "Los Angeles",
      region: "CA",
      postcode: "90001",
      countryId: "US",
      telephone: "987-654-3210",
    },
    paymentMethod: "Credit Card",
    items: [
      {
        itemId: 1,
        sku: "product-001",
        name: "Sample Product",
        qtyOrdered: 1,
        qtyInvoiced: 1,
        qtyShipped: 1,
        qtyRefunded: 0,
        price: "$100.00",
        priceInclTax: "$110.00",
        rowTotal: "$100.00",
        rowTotalInclTax: "$110.00",
        rowTotalWithDiscount: "$90.00",
        taxAmount: "$10.00",
        taxPercent: 10,
        discountAmount: "$10.00",
        discountPercent: 10,
        attributes: [
          {
            id: 5,
            label: "Color",
            value: "green",
          },
          {
            id: 6,
            label: "Size",
            value: "M",
          },
        ],
        customOptions: [
          {
            id: 3,
            label: "Material",
            value: "Cotton",
          },
        ],
      },
      {
        itemId: 2,
        sku: "product-003",
        name: "Sample Widget",
        qtyOrdered: 2,
        qtyInvoiced: 2,
        qtyShipped: 2,
        qtyRefunded: 0,
        price: "$25.00",
        priceInclTax: "$27.50",
        rowTotal: "$50.00",
        rowTotalInclTax: "$55.00",
        rowTotalWithDiscount: "$45.00",
        taxAmount: "$2.50",
        taxPercent: 10,
        discountAmount: "$5.00",
        discountPercent: 10,
        attributes: [
          {
            id: 7,
            label: "Material",
            value: "Plastic",
          },
        ],
        customOptions: [
          {
            id: 4,
            label: "Size",
            value: "Small",
          },
        ],
      },
      {
        itemId: 3,
        sku: "product-004",
        name: "Sample Lamp",
        qtyOrdered: 1,
        qtyInvoiced: 1,
        qtyShipped: 1,
        qtyRefunded: 0,
        price: "$40.00",
        priceInclTax: "$44.00",
        rowTotal: "$40.00",
        rowTotalInclTax: "$44.00",
        rowTotalWithDiscount: "$36.00",
        taxAmount: "$4.00",
        taxPercent: 10,
        discountAmount: "$4.00",
        discountPercent: 10,
        attributes: [
          {
            id: 10,
            label: "Material",
            value: "Wood",
          },
        ],
        customOptions: [
          {
            id: 6,
            label: "Color",
            value: "Brown",
          },
        ],
      },
    ],
    statusHistories: [
      {
        createdAt: "2024-02-01 14:15:00",
        status: "Shipped",
        comment: "Order shipped.",
      },
    ],
  },
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const orderId = parseInt(searchParams.get("orderId") ?? "");

  if (!orderId || isNaN(orderId)) {
    return Response.json(
      { status: "error", message: "Invalid order ID" },
      { status: 400 }
    );
  }

  try {
    const order = orders.find((o) => o.entityId === orderId);

    if (!order) {
      return Response.json(
        { status: "error", message: "Order not found" },
        { status: 404 }
      );
    }

    const response: OrderAPI.OrderedItemResponse = {
      status: "success",
      message: "Order retrieved successfully",
      data: {
        orderDetails: order,
      },
    };

    return Response.json(response);
  } catch (error) {
    console.error("Error fetching order details:", error);
    return Response.json(
      { status: "error", message: "Failed to fetch order details" },
      { status: 500 }
    );
  }
}
