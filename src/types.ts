export interface Review {
	rating: number;
	comment: string;
	date: string;
	reviewerName: string;
	reviewerEmail: string;
}

export interface Dimensions {
	width: number;
	height: number;
	depth: number;
}

export interface Product {
	id: number;
	title: string;
	description: string;
	category: string;
	price: number;
	discountPercentage: number;
	rating: number;
	stock: number;
	brand?: string;
	sku: string;
	weight: number;
	dimensions: Dimensions;
	warrantyInformation: string;
	shippingInformation: string;
	availabilityStatus: string;
	returnPolicy: string;
	minimumOrderQuantity: number;
	reviews: Review[];
	thumbnail: string;
	images: string[];
}

export interface Category {
	slug: string;
	name: string;
	url: string;
}

export interface ProductListResponse {
	products: Product[];
	total: number;
	skip: number;
	limit: number;
}

export type SortField = 'none' | 'price' | 'stock';
export type SortOrder = 'asc' | 'desc';
export type SortValue = 'none' | 'price-asc' | 'price-desc' | 'stock-asc' | 'stock-desc';

export const isLowStock = (p: Pick<Product, 'availabilityStatus'>): boolean =>
	p.availabilityStatus === 'Low Stock';

export type PatchFunction = (
	next: Record<string, string | null>,
	resetPage?: boolean,
) => void;
