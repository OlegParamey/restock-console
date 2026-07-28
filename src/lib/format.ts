import type { Product, Review } from '../types';

export const money = (n: number): string =>
	n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export const titleCase = (s: string): string =>
	s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

export function computeAverage(reviews: Review[]): number {
	if (!reviews.length) return 0;
	return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}

export const stars = (rating: number): string => {
	const r = Math.round(rating);
	return '★'.repeat(r) + '☆'.repeat(5 - r);
};

export const dims = (p: Pick<Product, 'dimensions'>): string =>
	`${p.dimensions.width} × ${p.dimensions.height} × ${p.dimensions.depth} cm`;
