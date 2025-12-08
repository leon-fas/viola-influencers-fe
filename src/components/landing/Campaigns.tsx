import {
	DecorativeSparkle,
	DecorativeStar,
} from '@/components/decorations/DecorativeElements'

const campaignSlides = [
	{
		image:
			'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop',
	},
	{
		image:
			'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
	},
	{
		image:
			'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop',
	},
	{
		image:
			'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=600&fit=crop',
	},
	{
		image:
			'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=600&fit=crop',
	},
	{
		image:
			'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=600&fit=crop',
	},
	{
		image:
			'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=600&fit=crop',
	},
	{
		image:
			'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=600&fit=crop',
	},
]

const Campaigns = () => {
	return (
		<section
			id="campaigns"
			className="bg-background relative overflow-hidden py-24"
		>
			<DecorativeStar className="text-viola-yellow animate-spin-slow absolute top-16 right-[15%] h-5 w-5" />
			<DecorativeSparkle className="text-primary animate-pulse-soft absolute bottom-20 left-[10%] h-6 w-6" />

			<div className="relative container mx-auto mb-12">
				{/* Header */}
				<div className="mx-auto flex max-w-7xl flex-col gap-6 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
					<div>
						<span className="bg-viola-yellow-soft text-foreground mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium">
							<span className="bg-viola-yellow h-1.5 w-1.5 rounded-full" />
							Our Work
						</span>
						<h2 className="font-display text-foreground text-3xl font-bold md:text-4xl lg:text-5xl">
							See Our <span className="text-primary">Campaigns</span> in Action
						</h2>
					</div>
					<p className="text-muted-foreground max-w-md lg:text-right">
						Browse through hundreds of successful influencer campaigns we've
						delivered for top brands across Indonesia.
					</p>
				</div>
			</div>

			{/* Infinite Slider */}
			<div className="relative w-full overflow-hidden">
				<div className="animate-marquee flex gap-4">
					{[...campaignSlides, ...campaignSlides].map((slide, index) => (
						<div key={index} className="w-[280px] flex-shrink-0 md:w-[320px]">
							<div className="shadow-card relative aspect-[3/4] overflow-hidden rounded-3xl">
								<img
									src={slide.image}
									alt={`Campaign ${(index % campaignSlides.length) + 1}`}
									className="h-full w-full object-cover"
								/>
								{/* Subtle overlay */}
								<div className="from-foreground/20 absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}

export default Campaigns
