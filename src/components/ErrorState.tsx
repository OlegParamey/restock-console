export default function ErrorState({
	message,
	onRetry,
}: {
	message: string;
	onRetry?: () => void;
}) {
	return (
		<div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
			<div className="text-sm text-console-warning-text font-medium">{message}</div>
			{onRetry && (
				<button
					onClick={onRetry}
					className="px-3 py-1.5 rounded-lg border border-console-border-soft text-sm text-console-text-secondary hover:bg-console-hover-bg"
				>
					Retry
				</button>
			)}
		</div>
	);
}
