import {
	ComposableMap,
	Geographies,
	Geography,
	Line,
	Marker,
} from 'react-simple-maps'

interface RegionLabelProps {
	name: string
	percentage: number
	coordinates: [number, number]
	labelOffset: [number, number]
}

// Region data with geographic coordinates and label positions
const REGION_LABELS: RegionLabelProps[] = [
	// Sumatra regions (western side) - vertically stacked
	{
		name: 'Aceh',
		percentage: 2,
		coordinates: [95.3, 5.5],
		labelOffset: [-50, 50],
	},
	{
		name: 'North Sumatera',
		percentage: 4,
		coordinates: [99, 2.5],
		labelOffset: [-100, 10],
	},
	{
		name: 'West Sumatera',
		percentage: 2,
		coordinates: [100.5, -1],
		labelOffset: [-150, 10],
	},
	{
		name: 'Riau',
		percentage: 2,
		coordinates: [102, 0.5],
		labelOffset: [50, 50],
	},
	{
		name: 'Lampung',
		percentage: 2,
		coordinates: [105, -5],
		labelOffset: [-100, -10],
	},

	// Java regions - maximum spread in all directions
	{
		name: 'Jakarta',
		percentage: 18,
		coordinates: [106.85, -6.2],
		labelOffset: [-30, -100],
	},
	{
		name: 'Banten',
		percentage: 9,
		coordinates: [106, -6.4],
		labelOffset: [-50, -50],
	},
	{
		name: 'West Java',
		percentage: 25,
		coordinates: [107.6, -7],
		labelOffset: [40, -55],
	},
	{
		name: 'Yogya',
		percentage: 9,
		coordinates: [110.4, -7.8],
		labelOffset: [40, -100],
	},
	{
		name: 'Central Java',
		percentage: 9,
		coordinates: [110.4, -7.5],
		labelOffset: [20, 50],
	},
	{
		name: 'East Java',
		percentage: 12,
		coordinates: [112.7, -7.5],
		labelOffset: [40, -65],
	},

	// Other islands (eastern side) - vertically stacked
	{
		name: 'Kalimantan',
		percentage: 5,
		coordinates: [114, 0],
		labelOffset: [30, 100],
	},
	{
		name: 'Sulawesi',
		percentage: 2,
		coordinates: [120.3, -1.5],
		labelOffset: [70, 100],
	},
	{
		name: 'Bali',
		percentage: 2,
		coordinates: [115.2, -8.5],
		labelOffset: [20, 45],
	},
	{
		name: 'NTT & NTB',
		percentage: 2,
		coordinates: [118.5, -8.6],
		labelOffset: [40, -70],
	},
]

const IndonesiaMap = ({ className = '' }: { className?: string }) => {
	// Set to true to show debug grid and guides
	const DEBUG_MODE = false

	return (
		<div className={className}>
			<svg width="0" height="0">
				<defs>
					<pattern
						id="stipple-texture"
						x="0"
						y="0"
						width="8"
						height="8"
						patternUnits="userSpaceOnUse"
					>
						<circle cx="2" cy="2" r="0.8" className="fill-foreground/60" />
						<circle cx="6" cy="6" r="0.8" className="fill-foreground/60" />
						<circle cx="2" cy="6" r="0.6" className="fill-foreground/40" />
						<circle cx="6" cy="2" r="0.6" className="fill-foreground/40" />
					</pattern>

					{/* Grid pattern for debugging */}
					<pattern
						id="debug-grid"
						x="0"
						y="0"
						width="10"
						height="10"
						patternUnits="userSpaceOnUse"
					>
						<path
							d="M 10 0 L 0 0 0 10"
							fill="none"
							stroke="rgba(255, 0, 0, 0.2)"
							strokeWidth="0.5"
						/>
					</pattern>
				</defs>
			</svg>

			<ComposableMap
				projection="geoMercator"
				projectionConfig={{
					center: [118, -3],
					scale: 700,
				}}
				width={1000}
				height={500}
				className="h-auto w-full"
			>
				{/* Debug grid overlay */}
				{DEBUG_MODE && (
					<rect
						x={-180}
						y={-90}
						width={360}
						height={180}
						fill="url(#debug-grid)"
						opacity={0.3}
					/>
				)}

				<Geographies
					geography="https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json"
					fill="url(#stipple-texture)"
					stroke="currentColor"
					strokeWidth={0.5}
					className="text-foreground/20"
				>
					{({ geographies }) =>
						geographies
							.filter((geo) => geo.id === '360') // Indonesia only
							.map((geo) => (
								<Geography
									key={geo.rsmKey}
									geography={geo}
									style={{
										default: { outline: 'none' },
										hover: { outline: 'none' },
										pressed: { outline: 'none' },
									}}
								/>
							))
					}
				</Geographies>

				{/* Region labels with callouts */}
				{REGION_LABELS.map((region) => {
					const [lon, lat] = region.coordinates
					const [offsetX, offsetY] = region.labelOffset
					const labelX = lon + offsetX / 20 // Scale down offset for map coords
					const labelY = lat + offsetY / 20

					return (
						<g key={region.name}>
							{/* Callout line */}
							<Line
								from={region.coordinates}
								to={[labelX, labelY]}
								stroke="hsl(16 90% 65%)"
								strokeWidth={1.5}
								strokeOpacity={0.5}
							/>

							{/* Anchor dot */}
							<Marker coordinates={region.coordinates}>
								<circle
									r={DEBUG_MODE ? 5 : 3}
									fill="hsl(16 90% 65%)"
									stroke="white"
									strokeWidth={1.5}
								/>
								{DEBUG_MODE && (
									<text
										y={-10}
										textAnchor="middle"
										className="fill-blue-500 font-mono text-[8px]"
									>
										{lon.toFixed(1)}, {lat.toFixed(1)}
									</text>
								)}
							</Marker>

							{/* Label */}
							<Marker coordinates={[labelX, labelY]}>
								{DEBUG_MODE && (
									<>
										{/* Bounding box for label */}
										<rect
											x={-40}
											y={-12}
											width={80}
											height={24}
											fill="none"
											stroke="lime"
											strokeWidth={0.5}
											strokeDasharray="2,2"
										/>
										{/* Offset indicator */}
										<text
											y={-18}
											textAnchor="middle"
											className="fill-lime-500 font-mono text-[8px]"
										>
											[{offsetX}, {offsetY}]
										</text>
									</>
								)}
								<text
									textAnchor="middle"
									className="fill-foreground text-[10px] font-semibold tracking-wide uppercase"
								>
									{region.name}
								</text>
								<text
									textAnchor="middle"
									y={10}
									className="fill-[hsl(16,90%,65%)] text-[12px] font-bold"
								>
									{region.percentage}%
								</text>
							</Marker>
						</g>
					)
				})}
			</ComposableMap>
		</div>
	)
}

export default IndonesiaMap
