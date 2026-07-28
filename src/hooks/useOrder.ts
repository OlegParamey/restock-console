import { useCallback, useEffect, useState } from 'react';

const KEY = 'restock_order';

export function useOrder() {
	const [count, setCount] = useState<number>(() => {
		const raw = localStorage.getItem(KEY);
		return raw ? parseInt(raw, 10) || 0 : 0;
	});

	useEffect(() => {
		localStorage.setItem(KEY, String(count));
	}, [count]);

	const add = useCallback((qty = 1) => setCount((c) => c + qty), []);
	const reset = useCallback(() => setCount(0), []);

	return { count, add, reset };
}
