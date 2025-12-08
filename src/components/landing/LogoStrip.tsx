const LogoStrip = () => {
	const brands = [
		{ name: 'P&G', category: 'Beauty' },
		{ name: 'Pantene', category: 'Beauty' },
		{ name: 'Olay', category: 'Beauty' },
		{ name: 'Wardah', category: 'Beauty' },
		{ name: 'Garnier', category: 'Beauty' },
		{ name: 'Scarlett', category: 'Beauty' },
		{ name: 'Wings', category: 'F&B' },
		{ name: 'IndoFood', category: 'F&B' },
		{ name: 'Frisian Flag', category: 'F&B' },
		{ name: 'Oatside', category: 'F&B' },
		{ name: 'Campina', category: 'F&B' },
		{ name: 'Uniqlo', category: 'Fashion' },
		{ name: 'BCA Digital', category: 'Finance' },
		{ name: 'Bank Indonesia', category: 'Finance' },
		{ name: 'Paxel', category: 'Logistics' },
		{ name: 'Lalamove', category: 'Logistics' },
	]

	return (
		<section className="border-border bg-card/50 border-y py-12">
			<div className="container mx-auto mb-8">
				<p className="text-muted-foreground text-center text-sm font-medium tracking-wider uppercase">
					Trusted by 100+ Leading Brands & Agencies
				</p>
			</div>

			{/* Logo scroll container */}
			<div className="relative overflow-hidden">
				<div className="flex animate-[scroll_40s_linear_infinite] items-center gap-8">
					{[...brands, ...brands].map((brand, index) => (
						<div
							key={`${brand.name}-${index}`}
							className="bg-card border-border shadow-card hover:shadow-soft flex-shrink-0 rounded-2xl border px-6 py-3 transition-shadow"
						>
							<span className="text-foreground font-semibold whitespace-nowrap">
								{brand.name}
							</span>
						</div>
					))}
				</div>
			</div>

			<style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
		</section>
	)
}

export default LogoStrip
