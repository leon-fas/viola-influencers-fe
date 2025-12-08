const DecorativeStar = ({ className = '' }: { className?: string }) => (
	<svg className={className} viewBox="0 0 24 24" fill="currentColor">
		<path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
	</svg>
)

const DecorativeSparkle = ({ className = '' }: { className?: string }) => (
	<svg className={className} viewBox="0 0 32 32" fill="currentColor">
		<path d="M16 0C16 8.837 8.837 16 0 16C8.837 16 16 23.163 16 32C16 23.163 23.163 16 32 16C23.163 16 16 8.837 16 0Z" />
	</svg>
)

const DecorativeScribble = ({ className = '' }: { className?: string }) => (
	<svg
		className={className}
		viewBox="0 0 100 50"
		fill="none"
		stroke="currentColor"
		strokeWidth="3"
		strokeLinecap="round"
	>
		<path d="M5 25C20 10 40 40 55 25C70 10 90 40 95 25" />
	</svg>
)

const DecorativeCircle = ({ className = '' }: { className?: string }) => (
	<svg
		className={className}
		viewBox="0 0 100 100"
		fill="none"
		stroke="currentColor"
		strokeWidth="3"
	>
		<circle cx="50" cy="50" r="45" strokeDasharray="10 5" />
	</svg>
)

const DecorativeArrow = ({ className = '' }: { className?: string }) => (
	<svg
		className={className}
		viewBox="0 0 60 60"
		fill="none"
		stroke="currentColor"
		strokeWidth="2.5"
		strokeLinecap="round"
		strokeLinejoin="round"
	>
		<path d="M10 50C20 40 30 30 50 10" />
		<path d="M35 8L50 10L48 25" />
	</svg>
)

const DecorativePlus = ({ className = '' }: { className?: string }) => (
	<svg className={className} viewBox="0 0 24 24" fill="currentColor">
		<rect x="10" y="0" width="4" height="24" rx="2" />
		<rect x="0" y="10" width="24" height="4" rx="2" />
	</svg>
)

export {
	DecorativeStar,
	DecorativeSparkle,
	DecorativeScribble,
	DecorativeCircle,
	DecorativeArrow,
	DecorativePlus,
}
