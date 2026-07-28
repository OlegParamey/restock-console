import { Outlet, Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useOrder } from '../hooks/useOrder';

export default function Layout() {
	const order = useOrder();
	const [pulse, setPulse] = useState(false);
	const prev = useRef(order.count);

	useEffect(() => {
		if (order.count !== prev.current) {
			setPulse(true);
			const t = setTimeout(() => setPulse(false), 150);
			prev.current = order.count;
			return () => clearTimeout(t);
		}
	}, [order.count]);

	return (
		<div className="min-h-screen flex justify-center">
			<div className="w-full max-w-[1240px] bg-console-bg border border-console-border-soft md:rounded-2xl overflow-hidden">
				<header className="flex items-center justify-between gap-4 px-5 py-3 bg-console-bg border-b border-console-border-soft sticky top-0 z-20">
					<Link
						to="/products"
						className="flex items-center gap-2.5 min-w-0 no-underline text-console-text-primary"
					>
						<div className="size-8 rounded-lg bg-console-text-primary text-console-text-on-accent grid place-items-center font-bold text-sm shrink-0">
							R
						</div>
						<div className="min-w-0">
							<div className="text-sm font-bold tracking-tight leading-none">
								Restock Console
							</div>
						</div>
					</Link>
					<div className="flex items-center gap-2 border border-console-border-strong rounded-lg px-3 py-1.5">
						<span className="text-sm text-console-text-secondary">Order</span>
						<span
							className={`min-w-6 h-6 px-1.5 rounded-full bg-console-warning-accent text-console-text-on-accent text-xs font-bold inline-flex items-center justify-center ${pulse ? 'animate-pop' : ''}`}
						>
							{order.count}
						</span>
					</div>
				</header>

				<Outlet context={{ addToOrder: order.add }} />
			</div>
		</div>
	);
}
