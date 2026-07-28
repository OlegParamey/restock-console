interface GalleryProps {
	activeImg: string;
	title: string;
	images: string[];
	galleryIdx: number;
	setGalleryIdx: (idx: number) => void;
}

export function Gallery({
	activeImg,
	title,
	images,
	galleryIdx,
	setGalleryIdx,
}: GalleryProps) {
	return (
		<div className="w-full flex flex-col items-center">
			<div className="w-full max-w-md aspect-square border border-console-border-soft rounded-xl overflow-hidden bg-console-bg-alt grid place-items-center">
				<img
					src={activeImg}
					alt={title}
					className="w-full h-full object-contain p-4"
				/>
			</div>
			{images.length > 1 && (
				<div className="flex gap-2 mt-2.5 w-full max-w-md flex-wrap">
					{images.map((src, i) => (
						<button
							key={i}
							onClick={() => setGalleryIdx(i)}
							className={`w-14 h-14 mr-auto rounded-lg overflow-hidden bg-console-bg border-2 ${
								i === galleryIdx
									? 'border-console-accent'
									: 'border-console-border'
							}`}
						>
							<img
								src={src}
								alt=""
								className="w-full h-full object-contain p-1"
							/>
						</button>
					))}
				</div>
			)}
		</div>
	);
}
