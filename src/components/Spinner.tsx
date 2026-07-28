export default function Spinner({ label }: { label?: string }) {
	return (
		<div className="flex flex-col items-center justify-center gap-3 py-16 text-console-text-tertiary text-sm">
			<div className="w-6 h-6 border-2 border-console-border-soft border-t-console-accent rounded-full animate-spin" />
			{label && <span>{label}</span>}
		</div>
	);
}
