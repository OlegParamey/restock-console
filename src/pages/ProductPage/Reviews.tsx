import { stars } from '../../lib/format';
import type { Review } from '../../types';

type ReviewOrder = 'newest' | 'oldest';

interface ReviewsProps {
	reviews: Review[];
	average: number;
	reviewOrder: ReviewOrder;
	setReviewOrder: (order: ReviewOrder) => void;
}

export function Reviews({ reviews, average, reviewOrder, setReviewOrder }: ReviewsProps) {
	return (
		<div className="mt-6 max-w-full">
			<div className="flex items-center gap-4 flex-wrap mb-3.5">
				<h2 className="text-lg font-bold m-0">Reviews</h2>
				{reviews.length > 0 && (
					<div className="flex items-center gap-2">
						<span className="text-console-rating text-base tracking-widest">
							{stars(average)}
						</span>
						<span className="text-sm font-bold">{average.toFixed(1)}</span>
						<span className="text-sm text-console-text-tertiary">
							computed from {reviews.length} reviews
						</span>
					</div>
				)}
				<div className="flex-1" />
				{reviews.length > 0 && (
					<div className="inline-flex rounded-lg border border-console-border bg-console-bg text-xs">
						<button
							onClick={() => setReviewOrder('newest')}
							className={`px-2.5 py-1 font-medium transition ${
								reviewOrder === 'newest'
									? 'bg-console-accent text-console-text-on-accent rounded-l-md'
									: 'text-console-text-secondary hover:bg-console-hover-bg-dark'
							}`}
						>
							Newest first
						</button>
						<button
							onClick={() => setReviewOrder('oldest')}
							className={`px-2.5 py-1 font-medium transition ${
								reviewOrder === 'oldest'
									? 'bg-console-accent text-console-text-on-accent rounded-r-md'
									: 'text-console-text-secondary hover:bg-console-hover-bg-dark'
							}`}
						>
							Oldest first
						</button>
					</div>
				)}
			</div>

			{reviews.length === 0 ? (
				<div className="border border-dashed border-console-border rounded-lg p-7 text-center text-console-text-tertiary text-sm">
					No reviews yet for this product.
				</div>
			) : (
				<div className="flex flex-col gap-2.5">
					{reviews.map((rv, i) => (
						<div
							key={i}
							className="border border-console-border-soft rounded-lg px-4 py-3.5 bg-console-bg"
						>
							<div className="flex items-center gap-2.5 mb-1.5">
								<span className="text-console-rating text-sm tracking-widest">
									{stars(rv.rating)}
								</span>
								<span className="font-semibold text-sm">
									{rv.reviewerName}
								</span>
								<span className="flex-1" />
								<span className="text-xs text-console-text-tertiary font-mono">
									{new Date(rv.date).toISOString().slice(0, 10)}
								</span>
							</div>
							<div className="text-sm text-console-text-secondary leading-normal">
								{rv.comment}
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
