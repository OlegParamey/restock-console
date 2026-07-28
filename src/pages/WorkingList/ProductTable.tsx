import { money, titleCase } from '../../lib/format';
import LowStockBadge from '../../components/LowStockBadge';
import { useNavigate } from 'react-router-dom';
import { Product } from '../../types';
import { isLowStock } from '../../types';

const TH_CLASS =
	'px-3.5 py-2.5 text-left text-xs font-semibold tracking-wide uppercase text-console-text-muted';
const TD_CLASS = 'pl-1 pr-3 py-1 border-b border-console-border-soft';

export const ProductTable: React.FC<{ products: Product[] }> = ({ products }) => {
	const navigate = useNavigate();
	const open = (id: number) => navigate(`/product/${id}`);

	return (
		<div className="border border-console-border-soft min-h-[60vh] rounded-lg overflow-x-auto bg-console-bg">
			<table className="w-full border-collapse text-xs min-w-[640px]">
				<thead>
					<tr className="bg-console-bg-header border-b border-console-border-soft">
						<th className={TH_CLASS + ' w-14'} />
						<th className={TH_CLASS}>Name</th>
						<th className={TH_CLASS + ' w-36 hidden sm:table-cell'}>Brand</th>
						<th className={TH_CLASS + ' w-40 hidden sm:table-cell'}>
							Category
						</th>
						<th className={TH_CLASS + ' w-32 text-right'}>Unit price</th>
						<th className={TH_CLASS + ' w-36 text-right'}>In stock</th>
					</tr>
				</thead>
				<tbody>
					{products.map((product) => (
						<ProductRow key={product.id} product={product} onOpen={open} />
					))}
				</tbody>
			</table>
		</div>
	);
};

function ProductRow({
	product,
	onOpen,
}: {
	product: Product;
	onOpen: (id: number) => void;
}) {
	const low = isLowStock(product);
	return (
		<tr
			onClick={() => onOpen(product.id)}
			className={`cursor-pointer hover:bg-console-hover-bg border-l-2 ${
				low
					? 'border-console-warning-accent bg-console-warning-bg-row'
					: 'border-transparent bg-console-bg'
			}`}
		>
			<td className={TD_CLASS}>
				<img
					src={product.thumbnail}
					alt=""
					loading="lazy"
					className="size-9 min-w-10 rounded-md border border-console-border-soft object-cover bg-console-bg-alt"
				/>
			</td>
			<td className={TD_CLASS}>
				<div className="font-semibold text-console-text-primary truncate">
					{product.title}
				</div>
				<div className="text-xs text-console-text-tertiary font-mono mt-0.5">
					{product.sku}
				</div>
				<div className="text-xs text-console-text-secondary mt-0.5 sm:hidden">
					{product.brand ?? '—'} · {titleCase(product.category)}
				</div>
			</td>
			<td
				className={
					TD_CLASS +
					' text-console-text-secondary truncate hidden sm:table-cell'
				}
			>
				{product.brand ?? '—'}
			</td>
			<td
				className={TD_CLASS + ' text-console-text-secondary hidden sm:table-cell'}
			>
				{titleCase(product.category)}
			</td>
			<td className={TD_CLASS + ' text-right font-mono'}>{money(product.price)}</td>
			<td className={TD_CLASS + ' text-right'}>
				<div className="inline-flex items-center gap-2 justify-end">
					<span className="font-mono text-console-text-primary">
						{product.stock}
					</span>
					{low && <LowStockBadge />}
				</div>
			</td>
		</tr>
	);
}
