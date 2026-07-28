import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import type { Product } from '../../types';
import { isLowStock } from '../../types';
import { money, titleCase } from '../../lib/format';
import LowStockBadge from '../../components/LowStockBadge';
import { Logistics } from './Logistics';

interface OutletCtx {
	addToOrder: (qty?: number) => void;
}

interface DetailsProps {
	product: Product;
}

export function Details({ product }: DetailsProps) {
	const { addToOrder } = useOutletContext<OutletCtx>();
	const [added, setAdded] = useState(false);

	const low = isLowStock(product);
	const isOutOfStock = product.stock === 0;

	const onAdd = () => {
		if (isOutOfStock) return;
		addToOrder(1);
		setAdded(true);
		setTimeout(() => setAdded(false), 1200);
	};

	return (
		<div className="md:pr-10">
			<div className="text-xs text-console-text-tertiary uppercase tracking-wide">
				{titleCase(product.category)}
			</div>
			<h1 className="text-2xl font-bold tracking-tight mt-1.5 mb-1.5 leading-tight">
				{product.title}
			</h1>
			<div className="flex items-center gap-3 text-console-text-secondary text-sm">
				<span>{product.brand ?? '—'}</span>
				<span className="text-console-text-disabled">·</span>
				<span className="font-mono text-console-text-tertiary">
					{product.sku}
				</span>
			</div>

			<div className="flex items-baseline gap-3.5 my-[18px]">
				<div className="text-3xl font-bold font-mono">{money(product.price)}</div>
				<div className="flex items-center gap-2">
					<span className="text-sm text-console-text-secondary font-mono">
						{product.stock} in stock
					</span>
					{low && <LowStockBadge />}
				</div>
			</div>

			<p className="text-sm leading-relaxed text-console-text-body mb-5 text-pretty">
				{product.description}
			</p>

			<button
				onClick={onAdd}
				disabled={isOutOfStock}
				className="w-full py-3 px-4 bg-console-accent text-console-text-on-accent border-none rounded-lg text-sm font-semibold cursor-pointer hover:brightness-95 transition disabled:opacity-40 disabled:cursor-not-allowed"
			>
				{isOutOfStock
					? 'Out of stock'
					: added
						? '✓ Added to order'
						: '+ Add to order'}
			</button>

			<Logistics
				weight={product.weight}
				dimensions={product.dimensions}
				shippingInformation={product.shippingInformation}
				returnPolicy={product.returnPolicy}
				warrantyInformation={product.warrantyInformation}
			/>
		</div>
	);
}
