import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDebounce } from './useDebounce';
import type { PatchFunction, SortValue } from '../types';

export function useProductFilters() {
	const [params, setParams] = useSearchParams();
	const search = params.get('search') ?? '';
	const category = params.get('category') ?? 'all';
	const sort = (params.get('sort') as SortValue) ?? 'none';
	const page = Math.max(1, parseInt(params.get('page') ?? '1', 10) || 1);

	const patch: PatchFunction = useCallback(
		(next, resetPage = true) => {
			const param = new URLSearchParams(params);
			Object.entries(next).forEach(([k, v]) => {
				if (v === null || v === '' || v === 'all' || v === 'none' || v === '0')
					param.delete(k);
				else param.set(k, v);
			});
			if (resetPage && !('page' in next)) param.delete('page');
			setParams(param, { replace: true });
		},
		[params, setParams],
	);

	const [searchInput, setSearchInput] = useState(search);
	const debounced = useDebounce(searchInput, 450);
	const typing = searchInput !== debounced;

	useEffect(() => {
		if (debounced !== search) patch({ search: debounced });
	}, [debounced]);

	useEffect(() => {
		setSearchInput(search);
	}, [search]);

	return {
		search,
		category,
		sort,
		page,
		patch,
		searchInput,
		setSearchInput,
		typing,
	};
}
