export default function LowStockBadge() {
	return (
		<span
			className={`inline-flex items-center gap-1 bg-console-warning-bg border border-console-warning-border text-console-warning-text font-bold rounded-full text-xs px-1.5 py-px'
			}`}
		>
			<span className="w-1.5 h-1.5 rounded-full bg-console-warning-accent animate-pulse" />
			Low
		</span>
	);
}
