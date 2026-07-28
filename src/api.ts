import type { Product, ProductListResponse, Category } from './types';

const BASE = 'https://dummyjson.com';
export const PAGE_SIZE = 30;

const LIST_FIELDS = 'title,brand,category,price,stock,sku,thumbnail,availabilityStatus';

interface ListParams {
	search: string;
	category: string;
	sortBy: string; // 'price' | 'stock' | ''
	order: string; // 'asc' | 'desc'
	page: number; // 1-based
}

function buildBrowseUrl({
	category,
	sortBy,
	order,
	page,
}: Omit<ListParams, 'search'>): string {
	const skip = (page - 1) * PAGE_SIZE;
	const querryString = new URLSearchParams();
	querryString.set('limit', String(PAGE_SIZE));
	querryString.set('skip', String(skip));
	querryString.set('select', LIST_FIELDS);
	if (sortBy) {
		querryString.set('sortBy', sortBy);
		querryString.set('order', order);
	}

	if (category && category !== 'all') {
		return `${BASE}/products/category/${encodeURIComponent(category)}?${querryString}`;
	}
	return `${BASE}/products?${querryString}`;
}

function buildSearchUrl({
	search,
	sortBy,
	order,
}: Omit<ListParams, 'category' | 'page'>): string {
	const querryString = new URLSearchParams();
	querryString.set('q', search.trim());
	querryString.set('limit', '0');
	querryString.set('select', LIST_FIELDS);
	if (sortBy) {
		querryString.set('sortBy', sortBy);
		querryString.set('order', order);
	}
	return `${BASE}/products/search?${querryString}`;
}

export async function fetchProducts(
	params: ListParams,
	signal?: AbortSignal,
): Promise<ProductListResponse> {
	const { search, category, sortBy, order, page } = params;

	if (search.trim()) {
		const res = await fetch(buildSearchUrl({ search, sortBy, order }), { signal });
		if (!res.ok) throw new Error(`Failed to load products (${res.status})`);
		const json: ProductListResponse = await res.json();

		// Searching only by the name
		const searchTrimmed = search.trim().toLowerCase();
		const matchedByName = json.products.filter((p) =>
			p.title.toLowerCase().includes(searchTrimmed),
		);

		const start = (page - 1) * PAGE_SIZE;
		const pageSlice = matchedByName.slice(start, start + PAGE_SIZE);

		return {
			...json,
			products: pageSlice,
			total: matchedByName.length,
			skip: start,
			limit: PAGE_SIZE,
		};
	}

	const res = await fetch(buildBrowseUrl({ category, sortBy, order, page }), {
		signal,
	});
	if (!res.ok) throw new Error(`Failed to load products (${res.status})`);
	return res.json();
}

export async function fetchProduct(
	id: number | string,
	signal?: AbortSignal,
): Promise<Product> {
	const res = await fetch(`${BASE}/products/${id}`, { signal });
	if (!res.ok) throw new Error(`Failed to load product (${res.status})`);
	return res.json();
}

export async function fetchCategories(signal?: AbortSignal): Promise<Category[]> {
	const res = await fetch(`${BASE}/products/categories`, { signal });
	if (!res.ok) throw new Error(`Failed to load categories (${res.status})`);
	return res.json();
}
