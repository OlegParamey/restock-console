import type React from 'react';
import { PAGE_SIZE } from '../../api';

interface PaginationProps {
	page: number;
	total: number;
	totalPages: number;
	onPageChange: (page: number) => void;
}

function pageWindow(page: number, total: number): number[] {
	const span = 2;
	const from = Math.max(1, page - span);
	const to = Math.min(total, page + span);
	const out: number[] = [];
	for (let i = from; i <= to; i++) out.push(i);
	return out;
}

const Pagination: React.FC<PaginationProps> = ({
	page,
	total,
	totalPages,
	onPageChange,
}) => {
	const start = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
	const end = Math.min(page * PAGE_SIZE, total);

	return (
		<div className="flex justify-between items-center gap-3 mt-4 flex-wrap">
			<div className="text-xs text-console-text-tertiary">
				Showing{' '}
				<b className="text-console-text-secondary">
					{start}–{end}
				</b>{' '}
				of {total} · {PAGE_SIZE} per page
			</div>
			<div className="flex items-center gap-1">
				<PagerBtn disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
					‹ Prev
				</PagerBtn>
				{pageWindow(page, totalPages).map((n) => (
					<button
						key={n}
						onClick={() => onPageChange(n)}
						className={`min-w-8 h-8 px-2 rounded-lg text-sm border ${
							n === page
								? 'border-console-accent bg-console-accent text-console-text-on-accent font-bold'
								: 'border-console-border-strong bg-console-bg text-console-text-secondary'
						}`}
					>
						{n}
					</button>
				))}
				<PagerBtn
					disabled={page >= totalPages}
					onClick={() => onPageChange(page + 1)}
				>
					Next ›
				</PagerBtn>
			</div>
		</div>
	);
};

function PagerBtn({
	disabled,
	onClick,
	children,
}: {
	disabled: boolean;
	onClick: () => void;
	children: React.ReactNode;
}) {
	return (
		<button
			disabled={disabled}
			onClick={onClick}
			className="px-3 h-8 rounded-lg text-sm border border-console-border-strong bg-console-bg text-console-text-secondary disabled:text-console-text-disabled disabled:cursor-default hover:enabled:bg-console-hover-bg"
		>
			{children}
		</button>
	);
}

export default Pagination;
