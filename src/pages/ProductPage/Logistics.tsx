import type { Product } from '../../types';
import { dims } from '../../lib/format';

type LogisticsProps = Pick<
	Product,
	| 'weight'
	| 'dimensions'
	| 'shippingInformation'
	| 'returnPolicy'
	| 'warrantyInformation'
>;

const CELL_CLASS = 'px-4 py-3 border-b border-console-border-soft';

export function Logistics(product: LogisticsProps) {
	return (
		<div className="mt-5 border border-console-border-soft rounded-xl overflow-hidden">
			<div className="px-4 py-2.5 bg-console-bg-alt border-b border-console-border-soft text-xs font-bold uppercase tracking-wide text-console-text-tertiary">
				Logistics
			</div>
			<div className="grid grid-cols-2">
				<div className={CELL_CLASS + ' border-r border-console-border-soft'}>
					<div className="text-xs text-console-text-tertiary">Weight</div>
					<div className="text-sm mt-0.5">{product.weight} kg</div>
				</div>
				<div className={CELL_CLASS}>
					<div className="text-xs text-console-text-tertiary">Dimensions</div>
					<div className="text-sm mt-0.5 font-mono">{dims(product)}</div>
				</div>
				<div className={CELL_CLASS + ' border-r border-console-border-soft'}>
					<div className="text-xs text-console-text-tertiary">Shipping</div>
					<div className="text-sm mt-0.5">{product.shippingInformation}</div>
				</div>
				<div className={CELL_CLASS}>
					<div className="text-xs text-console-text-tertiary">Returns</div>
					<div className="text-sm mt-0.5">{product.returnPolicy}</div>
				</div>
				<div className="px-4 py-3 col-span-2">
					<div className="text-xs text-console-text-tertiary">Warranty</div>
					<div className="text-sm mt-0.5">{product.warrantyInformation}</div>
				</div>
			</div>
		</div>
	);
}
