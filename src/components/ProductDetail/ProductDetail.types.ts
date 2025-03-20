export interface AttributeOptions {
	id: string;
	label: string;
	optionId: string;
	optionValue: string;
}

export interface SelectedAttribute {
	[key: string]: AttributeOptions | null;
}

export interface Props {
	productSku: string;
}

export interface RecentlyProductData {
	id: string;
	sku: string;
}