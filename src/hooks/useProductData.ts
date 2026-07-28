import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchProducts, fetchCategories } from '../api';
import type { Category, ProductListResponse, SortValue } from '../types';

const SORT_MAP: Record<SortValue, { sortBy: string; order: string }> = {
	none: { sortBy: '', order: '' },
	'price-asc': { sortBy: 'price', order: 'asc' },
	'price-desc': { sortBy: 'price', order: 'desc' },
	'stock-asc': { sortBy: 'stock', order: 'asc' },
	'stock-desc': { sortBy: 'stock', order: 'desc' },
};

interface UseProductDataParams {
	search: string;
	category: string;
	sort: SortValue;
	page: number;
}

export function useProductData({ search, category, sort, page }: UseProductDataParams) {
	const [data, setData] = useState<ProductListResponse | null>(null);
	const [categories, setCategories] = useState<Category[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const reqId = useRef(0);

	useEffect(() => {
		const ctrl = new AbortController();
		fetchCategories(ctrl.signal)
			.then(setCategories)
			.catch((e: unknown) => {
				if ((e as Error).name !== 'AbortError') {
					console.error('Failed to load categories', e);
				}
			});
		return () => ctrl.abort();
	}, []);

	const load = useCallback(() => {
		const ctrl = new AbortController();
		const id = ++reqId.current;
		setLoading(true);
		setError(null);
		const { sortBy, order } = SORT_MAP[sort];
		fetchProducts({ search, category, sortBy, order, page }, ctrl.signal)
			.then((res) => {
				if (id === reqId.current) setData(res);
			})
			.catch((e: unknown) => {
				if (id === reqId.current && (e as Error).name !== 'AbortError')
					setError((e as Error).message);
			})
			.finally(() => {
				if (id === reqId.current) setLoading(false);
			});
		return () => ctrl.abort();
	}, [search, category, sort, page]);

	useEffect(() => load(), [load]);

	return { data, categories, loading, error, load };
}
