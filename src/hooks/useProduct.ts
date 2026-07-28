import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchProduct } from '../api';
import type { Product } from '../types';

export function useProduct(id: string | undefined) {
	const [product, setProduct] = useState<Product | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const reqId = useRef(0);

	const load = useCallback(() => {
		if (!id) return;
		const ctrl = new AbortController();
		const rid = ++reqId.current;
		setLoading(true);
		setError(null);
		fetchProduct(id, ctrl.signal)
			.then((p) => {
				if (rid === reqId.current) setProduct(p);
			})
			.catch((e: unknown) => {
				if (rid === reqId.current && (e as Error).name !== 'AbortError')
					setError((e as Error).message);
			})
			.finally(() => {
				if (rid === reqId.current) setLoading(false);
			});
		return () => ctrl.abort();
	}, [id]);

	useEffect(() => load(), [load]);

	return { product, loading, error, load };
}
