import { Check, Megaphone, Users, Video } from 'lucide-react'
import {
	DecorativeSparkle,
	DecorativeStar,
} from '@/components/decorations/DecorativeElements'

const services = [
	{
		icon: Megaphone,
		title: 'Creator Marketing',
		description:
			'Strategize and manage your campaign with multiple Statements of Work (SOWs) based on your campaign objectives.',
		features: [
			'UGC Content / Social Media Content',
			'Branded Content Post',
			'Product Review / Affiliate',
			'User Acquisition',
			'Campaign Giveaway',
			'Activation Store Visit',
		],
		iconBg: 'bg-viola-coral',
		iconColor: 'text-foreground',
	},
	{
		icon: Video,
		title: 'Live Streaming',
		description:
			"Strategize and unleash the power of social commerce to boost your brand's sales by optimizing live shopping and driving growth.",
		features: [
			'6 Studio Available',
			'Professional Hosts',
			'Ads Optimization',
			'End-to-end Live Management',
			'24/7 Capabilities',
		],
		iconBg: 'bg-viola-yellow',
		iconColor: 'text-foreground',
	},
	{
		icon: Users,
		title: 'Homeless Media',
		description: 'Engage more deeply through Homeless Media promotion.',
		features: [
			'Creative Distribution',
			'Viral Loops',
			'Cross-Platform Reach',
			'Community Building',
		],
		iconBg: 'bg-viola-purple',
		iconColor: 'text-foreground',
	},
]

const Services = () => {
	return (
		<section
			id="services"
			className="bg-background relative overflow-hidden py-24"
		>
			{/* Decorative elements */}
			<DecorativeStar className="text-primary animate-spin-slow absolute top-24 left-[8%] h-5 w-5" />
			<DecorativeSparkle className="text-viola-yellow animate-pulse-soft absolute right-[15%] bottom-20 h-7 w-7" />

			{/* Soft gradient blobs */}
			<div className="bg-viola-mint-soft absolute top-0 right-0 h-96 w-96 rounded-full opacity-30 blur-3xl" />
			<div className="bg-viola-yellow-soft absolute bottom-0 left-0 h-96 w-96 rounded-full opacity-30 blur-3xl" />

			<div className="relative container mx-auto">
				<div className="mx-auto mb-16 max-w-3xl text-center">
					<span className="bg-primary/10 text-primary mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold tracking-wider uppercase">
						What We Do
					</span>
					<h2 className="font-display text-foreground mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">
						Grow with our <span className="text-primary italic">Services</span>
					</h2>
					<p className="text-muted-foreground text-lg">
						Comprehensive solutions designed to amplify your brand voice through
						the power of creators.
					</p>
				</div>

				<div className="grid gap-6 md:grid-cols-3">
					{services.map((service, index) => (
						<div
							key={service.title}
							className="group bg-card border-border/50 shadow-card hover:shadow-soft rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1"
							style={{ animationDelay: `${index * 0.1}s` }}
						>
							{/* Icon */}
							<div
								className={`h-14 w-14 rounded-2xl ${service.iconBg} mb-6 flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
							>
								<service.icon className={`h-6 w-6 ${service.iconColor}`} />
							</div>

							{/* Title & Description */}
							<h3 className="font-display text-foreground mb-3 text-xl font-bold">
								{service.title}
							</h3>
							<p className="text-muted-foreground mb-6 text-sm leading-relaxed">
								{service.description}
							</p>

							{/* Features */}
							<ul className="space-y-3">
								{service.features.map((feature) => (
									<li key={feature} className="flex items-start gap-3">
										<Check className="text-primary mt-0.5 h-4 w-4 flex-shrink-0" />
										<span className="text-muted-foreground text-sm">
											{feature}
										</span>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}

export default Services
