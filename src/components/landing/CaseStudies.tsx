import { ArrowUpRight } from 'lucide-react'
import {
	DecorativeSparkle,
	DecorativeStar,
} from '@/components/decorations/DecorativeElements'

const caseStudies = [
	{
		title: 'Beauty Brand',
		image:
			'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop',
		description:
			'Boost brand awareness and GMV growth amidst intensifying competition',
		results: [
			{ value: '300', label: 'Creators/month' },
			{ value: '10X', label: 'ROI' },
			{ value: '72.7%', label: 'CTR' },
			{ value: '5X', label: 'CPV Reduction' },
		],
	},
	{
		title: 'Mie Sedaap KSC',
		image:
			'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop',
		description: 'Micro Bulk TikTok campaign for maximum engagement',
		results: [
			{ value: '34.9K', label: 'Engagement' },
			{ value: '39.71%', label: 'Views Rate' },
			{ value: '3.3M', label: 'Total Views' },
			{ value: '426', label: 'Total SOW' },
		],
	},
	{
		title: 'Bank Indonesia',
		image:
			'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop',
		description: 'Multi-platform campaign across TikTok & Instagram',
		results: [
			{ value: '50K', label: 'Engagement' },
			{ value: '573%', label: 'Views Rate' },
			{ value: '21.9M', label: 'Total Views' },
			{ value: '78', label: 'Total SOW' },
		],
	},
]

const CaseStudies = () => {
	return (
		<section
			id="case-studies"
			className="bg-background relative overflow-hidden py-24"
		>
			<DecorativeStar className="text-primary animate-spin-slow absolute top-20 left-[12%] h-5 w-5" />
			<DecorativeSparkle className="text-viola-yellow animate-pulse-soft absolute right-[8%] bottom-32 h-6 w-6" />

			<div className="relative container mx-auto">
				<div className="mx-auto mb-16 max-w-3xl text-center">
					<span className="bg-viola-coral-soft text-foreground mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium">
						<span className="bg-viola-coral h-1.5 w-1.5 rounded-full" />
						Success Stories
					</span>
					<h2 className="font-display text-foreground mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">
						What Say Our Customers
					</h2>
					<h2 className="font-display text-primary mb-6 text-3xl font-bold italic md:text-4xl lg:text-5xl">
						About Viola
					</h2>
					<p className="text-muted-foreground text-lg">
						Real campaigns, real impact. See how we've helped brands achieve
						extraordinary results.
					</p>
				</div>

				<div className="grid gap-6 md:grid-cols-3">
					{caseStudies.map((study) => (
						<div
							key={study.title}
							className="group bg-card shadow-card hover:shadow-soft overflow-hidden rounded-3xl transition-all duration-300"
						>
							{/* Image */}
							<div className="relative h-48 overflow-hidden">
								<img
									src={study.image}
									alt={study.title}
									className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
								/>
								<span className="bg-viola-coral text-card absolute top-4 left-4 rounded-full px-3 py-1.5 text-sm font-medium">
									Case Study
								</span>
							</div>

							{/* Content */}
							<div className="p-6">
								<h3 className="font-display text-foreground mb-2 text-xl font-bold">
									{study.title}
								</h3>
								<p className="text-muted-foreground mb-6 text-sm">
									{study.description}
								</p>

								{/* Results Grid */}
								<div className="mb-6 grid grid-cols-2 gap-3">
									{study.results.map((result) => (
										<div
											key={result.label}
											className="bg-muted/50 rounded-2xl p-3"
										>
											<div className="font-display text-foreground text-lg font-bold">
												{result.value}
											</div>
											<div className="text-muted-foreground text-xs">
												{result.label}
											</div>
										</div>
									))}
								</div>

								{/* Link */}
								<button className="text-foreground hover:text-primary group/link flex items-center gap-2 text-sm font-medium transition-colors">
									View Full Case Study
									<ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
								</button>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}

export default CaseStudies
