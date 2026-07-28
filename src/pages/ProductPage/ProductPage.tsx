import { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../../hooks/useProduct';
import { computeAverage } from '../../lib/format';
import Spinner from '../../components/Spinner';
import ErrorState from '../../components/ErrorState';
import { Gallery } from './Gallery';
import { Details } from './Details';
import { Reviews } from './Reviews';

export default function ProductPage() {
	const { id } = useParams();
	const navigate = useNavigate();

	const { product, loading, error, load } = useProduct(id);
	const [galleryIdx, setGalleryIdx] = useState(0);
	const [reviewOrder, setReviewOrder] = useState<'newest' | 'oldest'>('newest');

	useEffect(() => {
		setGalleryIdx(0);
	}, [product?.id]);

	const reviews = useMemo(() => {
		if (!product) return [];
		const list = [...product.reviews];
		list.sort((a, b) => {
			const da = new Date(a.date).getTime();
			const db = new Date(b.date).getTime();
			return reviewOrder === 'newest' ? db - da : da - db;
		});
		return list;
	}, [product, reviewOrder]);

	const average = useMemo(
		() => (product ? computeAverage(product.reviews) : 0),
		[product],
	);

	if (error)
		return (
			<div className="p-5">
				<ErrorState message={error} onRetry={load} />
			</div>
		);
	if (loading || !product)
		return (
			<div className="p-5">
				<Spinner label="Loading product…" />
			</div>
		);

	const images = product.images.length ? product.images : [product.thumbnail];
	const activeImg = images[Math.min(galleryIdx, images.length - 1)];

	return (
		<div className="px-6 pt-4 pb-8">
			<button
				onClick={() => navigate(-1)}
				className="bg-transparent rounded-lg p-2 border-2 border-console-accent text-console-accent text-sm text-center cursor-pointer py-1 mb-3 hover:text-console-text-on-accent hover:bg-console-accent"
			>
				← Go back
			</button>

			<div className="flex flex-col md:flex-row gap-8 items-start justify-center">
				<Gallery
					activeImg={activeImg}
					title={product.title}
					images={images}
					galleryIdx={galleryIdx}
					setGalleryIdx={setGalleryIdx}
				/>
				<Details product={product} />
			</div>

			<Reviews
				reviews={reviews}
				average={average}
				reviewOrder={reviewOrder}
				setReviewOrder={setReviewOrder}
			/>
		</div>
	);
}
