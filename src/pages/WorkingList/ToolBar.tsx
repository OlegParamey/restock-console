import { Link } from 'react-router-dom';
import { useProductFilters } from '../../hooks/useProductFilters';
import { Category } from '../../types';

interface ToolBarProps {
	runningOut: number;
	categories: Category[];
}

export const ToolBar: React.FC<ToolBarProps> = ({ runningOut, categories }) => {
	const { category, sort, patch, searchInput, setSearchInput, typing } =
		useProductFilters();

	const SEARCH_ALLOWED = /[^\p{L}\p{N}\s'"%&.#-]/gu;
	const MULTI_SPACE = /\s{2,}/g;

	function sanitizeSearch(value: string): string {
		return value.replace(SEARCH_ALLOWED, '').replace(MULTI_SPACE, ' ');
	}

	return (
		<div className="flex items-center gap-2.5 flex-wrap mb-3.5">
			<div className="relative flex-1 min-w-52 max-w-80">
				<span className="absolute left-3 top-1/2 -translate-y-1/2 text-console-text-tertiary text-sm">
					⌕
				</span>
				<input
					value={searchInput}
					onChange={(e) => setSearchInput(sanitizeSearch(e.target.value))}
					placeholder="Search by name…"
					className="w-full pl-7 pr-3 py-2 border border-console-border rounded-lg text-sm bg-console-bg focus:outline focus:outline-2 focus:outline-console-focus-ring"
				/>
				{typing && (
					<span className="absolute right-3 top-1/2 -translate-y-1/2 text-console-text-muted-light text-xs font-mono">
						…
					</span>
				)}
			</div>

			<select
				value={category}
				onChange={(e) => patch({ category: e.target.value })}
				className="px-3 py-2 border border-console-border rounded-lg text-[13px] bg-console-bg hover:bg-console-hover-bg"
			>
				<option value="all">All categories</option>
				{categories.map((c) => (
					<option key={c.slug} value={c.slug}>
						{c.name}
					</option>
				))}
			</select>

			<select
				value={sort}
				onChange={(e) => patch({ sort: e.target.value })}
				className="px-3 py-2 border border-console-border rounded-lg text-[13px] bg-console-bg hover:bg-console-hover-bg"
			>
				<option value="none">Sort: default</option>
				<option value="price-asc">Price ↑</option>
				<option value="price-desc">Price ↓</option>
				<option value="stock-asc">Stock ↑</option>
				<option value="stock-desc">Stock ↓</option>
			</select>
			<Link
				to="/products"
				className="px-3 py-2 border border-console-border rounded-lg text-[13px] bg-console-bg hover:bg-console-warning-bg"
			>
				Reset
			</Link>

			<div className="flex-1" />
			<div className="flex items-center gap-2 bg-console-warning-bg border border-console-warning-border text-console-warning-text rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap">
				<span className="w-2 h-2 rounded-full bg-console-warning-accent" />
				{runningOut} running out on this page
			</div>
		</div>
	);
};
