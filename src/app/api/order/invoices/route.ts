import { NextRequest } from "next/server";

// Static invoice details JSON
const invoicesResponse = {
  invoices: [
    {
      entityId: 123,
      invoiceId: 876876,
      items: [
        {
          itemId: 1,
          sku: "nike-air-max-90",
          name: "Nike Air Max 90",
          qtyInvoiced: 1,
          price: "$120.00",
          priceInclTax: "$130.00",
          rowTotal: "$120.00",
          rowTotalInclTax: "$130.00",
          rowTotalWithDiscount: "$110.00",
          taxAmount: "$10.00",
          taxPercent: 8,
          discountAmount: "$10.00",
          discountPercent: 10,
          attributes: [
            {
              id: 1,
              label: "Color",
              value: "Red",
            },
            {
              id: 2,
              label: "Size",
              value: "10",
            },
          ],
          customOptions: [
            {
              id: 1,
              label: "Lace Type",
              value: "Round",
            },
          ],
        },
        {
          itemId: 2,
          sku: "adidas-ultraboost",
          name: "Adidas UltraBoost 22",
          qtyInvoiced: 2,
          price: "$180.00",
          priceInclTax: "$195.00",
          rowTotal: "$360.00",
          rowTotalInclTax: "$390.00",
          rowTotalWithDiscount: "$340.00",
          taxAmount: "$30.00",
          taxPercent: 8,
          discountAmount: "$20.00",
          discountPercent: 5,
          attributes: [
            {
              id: 1,
              label: "Color",
              value: "Black",
            },
            {
              id: 2,
              label: "Size",
              value: "9",
            },
          ],
          customOptions: [
            {
              id: 1,
              label: "Sole Type",
              value: "Rubber",
            },
          ],
        },
      ],
      invoiceSummary: {
        subtotal: "$470.00",
        subtotalInclTax: "$520.00",
        shippingAmount: "$15.00",
        shippingMethod: "Express Shipping",
        shippingInclTaxAmount: "$16.50",
        grandTotal: "$536.50",
        grandTotalInclTax: "$536.50",
        taxDetails: {
          title: "Tax",
          value: "$40.00",
          appliedTax: [
            {
              percent: "8.25",
              title: "US-CA-*-Rate 1",
              taxAmount: "$25.00",
            },
            {
              percent: "10",
              title: "Rule15",
              taxAmount: "$15.00",
            },
          ],
        },
        discount: {
          title: "5% Off, 10% Off",
          amount: "$30.00",
        },
      },
    },
  ],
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
  shippingMethod: "Express Shipping",
  paymentMethod: "Credit Card",
};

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
    return Response.json({
      status: "success",
      message: "Invoice retrieved successfully",
      data: invoicesResponse,
    });
  } catch (error) {
    console.error("Error fetching invoice details:", error);
    return Response.json(
      { status: "error", message: "Failed to fetch invoice details" },
      { status: 500 }
    );
  }
}
