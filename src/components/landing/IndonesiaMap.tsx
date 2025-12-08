const IndonesiaMap = ({ className = '' }: { className?: string }) => {
	return (
		<svg
			viewBox="0 0 800 300"
			className={className}
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			{/* Sumatra */}
			<path
				d="M80 80 L120 60 L150 70 L170 100 L180 140 L170 180 L150 220 L120 240 L80 230 L60 190 L50 140 L60 100 Z"
				className="fill-viola-mint/40 stroke-viola-mint"
				strokeWidth="2"
			/>
			{/* Kalimantan */}
			<path
				d="M280 60 L340 50 L400 60 L420 100 L410 150 L380 180 L320 190 L270 170 L250 120 L260 80 Z"
				className="fill-viola-coral/30 stroke-viola-coral"
				strokeWidth="2"
			/>
			{/* Java - highlighted */}
			<path
				d="M180 200 L220 190 L280 185 L340 190 L380 195 L400 210 L380 225 L320 230 L260 225 L200 220 L170 210 Z"
				className="fill-primary/50 stroke-primary"
				strokeWidth="2"
			/>
			{/* Sulawesi */}
			<path
				d="M450 80 L480 60 L510 70 L520 100 L500 130 L520 160 L510 190 L480 200 L460 180 L470 140 L450 110 Z"
				className="fill-viola-yellow/40 stroke-viola-yellow"
				strokeWidth="2"
			/>
			{/* Papua */}
			<path
				d="M650 80 L720 70 L770 90 L780 130 L760 170 L720 190 L670 180 L640 140 L630 100 Z"
				className="fill-viola-purple/30 stroke-viola-purple"
				strokeWidth="2"
			/>
			{/* Small islands - Bali/NTT */}
			<ellipse
				cx="420"
				cy="230"
				rx="15"
				ry="10"
				className="fill-viola-coral/40 stroke-viola-coral"
				strokeWidth="1.5"
			/>
			<ellipse
				cx="460"
				cy="235"
				rx="20"
				ry="8"
				className="fill-viola-mint/30 stroke-viola-mint"
				strokeWidth="1.5"
			/>
			<ellipse
				cx="510"
				cy="238"
				rx="25"
				ry="8"
				className="fill-viola-yellow/30 stroke-viola-yellow"
				strokeWidth="1.5"
			/>
			{/* Maluku */}
			<ellipse
				cx="580"
				cy="150"
				rx="20"
				ry="30"
				className="fill-viola-purple/20 stroke-viola-purple"
				strokeWidth="1.5"
			/>

			{/* Location dots */}
			<circle cx="200" cy="205" r="8" className="fill-primary animate-pulse" />
			<circle cx="280" cy="195" r="6" className="fill-primary/70" />
			<circle cx="340" cy="200" r="5" className="fill-primary/60" />
			<circle cx="100" cy="140" r="4" className="fill-viola-mint" />
			<circle cx="350" cy="120" r="4" className="fill-viola-coral" />
			<circle cx="490" cy="130" r="4" className="fill-viola-yellow" />
			<circle cx="700" cy="130" r="4" className="fill-viola-purple" />
		</svg>
	)
}

export default IndonesiaMap
