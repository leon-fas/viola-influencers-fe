const LogoStrip = () => {
	const brandLogos = [
		{ name: 'AnterAja', logo: '/static/images/brands/anteraja.png' },
		{
			name: 'Bank Indonesia',
			logo: '/static/images/brands/bank-indonesia.png',
		},
		{ name: 'BCA Digital', logo: '/static/images/brands/bca-digital.png' },
		{ name: 'Campina', logo: '/static/images/brands/campina.png' },
		{ name: 'Deca Group', logo: '/static/images/brands/deca-group.png' },
		{ name: 'Downy', logo: '/static/images/brands/downy.svg' },
		{ name: 'Duvaderm', logo: '/static/images/brands/duvaderm.jpg' },
		{ name: 'Fresh', logo: '/static/images/brands/fresh.svg' },
		{ name: 'Frisian Flag', logo: '/static/images/brands/frisian-flag.png' },
		{ name: 'Garnier', logo: '/static/images/brands/garnier.webp' },
		{
			name: 'Head & Shoulders',
			logo: '/static/images/brands/head-shoulders.png',
		},
		{ name: 'Herbal', logo: '/static/images/brands/herbal.png' },
		{ name: 'Implora', logo: '/static/images/brands/implora.png' },
		{ name: 'J Trust Bank', logo: '/static/images/brands/j-trust-bank.svg' },
		{ name: 'Lalamove', logo: '/static/images/brands/lalamove.png' },
		{ name: 'Lion Parcel', logo: '/static/images/brands/lion-parcel.png' },
		{ name: 'Majoo', logo: '/static/images/brands/majoo.svg' },
		{ name: 'Mothercare', logo: '/static/images/brands/mothercare.jpeg' },
		{ name: 'Neurobion', logo: '/static/images/brands/neurobion.svg' },
		{ name: 'Npure', logo: '/static/images/brands/npure.webp' },
		{ name: 'Oatside', logo: '/static/images/brands/oatside.png' },
		{ name: 'OCBC', logo: '/static/images/brands/ocbc.png' },
		{ name: 'Olay', logo: '/static/images/brands/olay.svg' },
		{ name: 'P&G', logo: '/static/images/brands/p&g.png' },
		{ name: 'Pantene', logo: '/static/images/brands/pantene.png' },
		{ name: 'Paxel', logo: '/static/images/brands/paxel.svg' },
		{ name: 'Roughneck', logo: '/static/images/brands/roughneck.jpg' },
		{ name: 'Sangobion', logo: '/static/images/brands/sangobion.svg' },
		{ name: 'Sedap Bumbu', logo: '/static/images/brands/sedap-bumbu.png' },
		{ name: 'Somethinc', logo: '/static/images/brands/somethinc.png' },
		{ name: 'Staccato', logo: '/static/images/brands/staccato.png' },
		{ name: 'Triv', logo: '/static/images/brands/triv.png' },
		{ name: 'Uniqlo', logo: '/static/images/brands/uniqlo.jpeg' },
		{ name: 'Vicks', logo: '/static/images/brands/vicks.png' },
		{ name: 'Voila ID', logo: '/static/images/brands/voila-id.webp' },
		{ name: 'Wardah', logo: '/static/images/brands/wardah.png' },
		{ name: 'Wings', logo: '/static/images/brands/wings.svg' },
		{ name: 'You', logo: '/static/images/brands/you.png' },
	]

	// Split into 3 rows
	const itemsPerRow = Math.ceil(brandLogos.length / 3)
	const rows = [
		brandLogos.slice(0, itemsPerRow),
		brandLogos.slice(itemsPerRow, itemsPerRow * 2),
		brandLogos.slice(itemsPerRow * 2),
	]

	return (
		<section className="border-border bg-card/50 border-y py-12">
			<div className="container mx-auto mb-8">
				<p className="text-muted-foreground text-center text-sm font-medium tracking-wider uppercase">
					Trusted by 100+ Leading Brands & Agencies
				</p>
			</div>

			{/* Logo scroll container - 3 rows */}
			<div className="relative overflow-hidden">
				{rows.map((row, rowIndex) => (
					<div
						key={rowIndex}
						className="relative mb-4 overflow-hidden last:mb-0"
					>
						<div
							className="animate-marquee flex items-center gap-8"
							style={{
								animationDirection: rowIndex % 2 === 0 ? 'normal' : 'reverse',
								animationDuration:
									rowIndex === 0 ? '30s' : rowIndex === 1 ? '35s' : '40s',
							}}
						>
							{[...row, ...row].map((brand, index) => (
								<div
									key={`${brand.name}-${index}`}
									className="bg-card/80 border-border shadow-card hover:shadow-soft shrink-0 rounded-xl border p-3 backdrop-blur-sm transition-all hover:scale-105"
								>
									<div className="flex h-14 w-28 items-center justify-center">
										<img
											src={brand.logo}
											alt={`${brand.name} logo`}
											className="h-full w-full object-contain grayscale filter transition-all duration-300 hover:grayscale-0"
										/>
									</div>
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		</section>
	)
}

export default LogoStrip
