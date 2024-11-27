export const headerInfoResponse = {
	status: "success",
	message: "",
	data: {
		sell: [
			{
				rule_id: 1,
				description: "Buy 3 tee shirts and get the 4th free",
				coupon_code: "H20",
			},
			{
				rule_id: 2,
				description: "Free shipping on any purchase over $50",
				coupon_code: "H20",
			},
			{
				rule_id: 3,
				description: "20% OFF Ever $200-plus purchase!*",
				coupon_code: "H20",
			},
			{
				rule_id: 4,
				description: "Use promo code H20 at checkout",
				coupon_code: "H20",
			},
		],
		language: {
			available: {
				default: "Default Store View",
				it: "Italian",
				en: "English",
			},
			default: "default",
		},
		currency: {
			available: ["EUR", "HKD", "INR", "JPY", "USD"],
			default: "USD",
		},
		logo: {
			image: "http://localhost.headless.com/media/logo/default/logo.png",
		},
		contact_info: {
			number: "73893838383",
			email: "owner@example.com",
		},
		wishlist_count: 0,
		cart_count: 0,
	},
};
