import { useMemo } from 'react';
import { PAGE_SIZE } from '../../api';
import { isLowStock } from '../../types';
import { useProductFilters } from '../../hooks/useProductFilters';
import { useProductData } from '../../hooks/useProductData';
import Spinner from '../../components/Spinner';
import ErrorState from '../../components/ErrorState';
import Pagination from './Pagination';
import { ProductTable } from './ProductTable';
import { ToolBar } from './ToolBar';

export default function WorkingList() {
	const { search, category, sort, page, patch } = useProductFilters();
	const { data, categories, loading, error, load } = useProductData({
		search,
		category,
		sort,
		page,
	});

	const products = data?.products ?? [];
	const runningOut = useMemo(() => products.filter(isLowStock).length, [products]);

	const total = data?.total ?? 0;
	const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

	const goPage = (n: number) =>
		patch({ page: String(Math.min(Math.max(1, n), totalPages)) }, false);

	return (
		<div className="p-4 pb-7">
			<ToolBar runningOut={runningOut} categories={categories} />
			{error ? (
				<ErrorState message={error} onRetry={load} />
			) : loading ? (
				<Spinner label="Loading products…" />
			) : total === 0 ? (
				<div className="text-center py-12 text-console-text-tertiary text-sm">
					No products match the current filters.
				</div>
			) : (
				<>
					<ProductTable products={products} />
					<Pagination
						page={page}
						total={total}
						totalPages={totalPages}
						onPageChange={goPage}
					/>
				</>
			)}
		</div>
	);
}
