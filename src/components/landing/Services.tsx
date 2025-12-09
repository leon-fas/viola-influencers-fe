import { Check, Megaphone, Users, Video } from 'lucide-react'
import {
	DecorativeSparkle,
	DecorativeStar,
} from '@/components/decorations/DecorativeElements'
import { SectionBadge } from '@/components/ui/section-badge'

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
		iconBg: 'bg-gradient-to-br from-pink-400 to-red-400 shadow-pink-200',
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
		iconBg: 'bg-gradient-to-br from-blue-400 to-blue-500 shadow-blue-200',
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
		iconBg: 'bg-gradient-to-br from-yellow-400 to-orange-400 shadow-orange-200',
	},
]

const Services = () => {
	return (
		<section
			id="services"
			className="bg-background relative overflow-hidden py-32"
		>
			{/* Decorative elements */}
			<DecorativeStar className="text-primary animate-spin-slow absolute top-24 left-[8%] h-5 w-5" />
			<DecorativeSparkle className="text-viola-yellow animate-pulse-soft absolute right-[15%] bottom-20 h-7 w-7" />

			{/* Soft gradient blobs */}
			<div className="bg-viola-mint-soft absolute top-0 right-0 h-96 w-96 rounded-full opacity-30 blur-3xl" />
			<div className="bg-viola-yellow-soft absolute bottom-0 left-0 h-96 w-96 rounded-full opacity-30 blur-3xl" />

			<div className="relative container mx-auto px-6">
				<div className="mx-auto mb-20 max-w-3xl text-center">
					<SectionBadge variant="primary">What We Do</SectionBadge>
					<h2 className="font-display text-foreground mb-6 text-3xl font-bold md:text-4xl lg:text-5xl">
						Grow with our <span className="text-primary italic">Services</span>
					</h2>
					<p className="text-muted-foreground text-lg leading-relaxed font-light">
						Comprehensive solutions designed to amplify your brand voice through
						the power of creators.
					</p>
				</div>

				<div className="grid gap-8 lg:grid-cols-3">
					{services.map((service) => (
						<div
							key={service.title}
							className="bg-card group border-border/50 rounded-[2rem] border p-10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)]"
						>
							{/* Icon */}
							<div
								className={`mb-8 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg transition-transform duration-500 group-hover:scale-110 ${service.iconBg}`}
							>
								<service.icon className="h-6 w-6 text-white" />
							</div>

							{/* Title & Description */}
							<h3 className="font-display text-foreground mb-4 text-2xl font-bold">
								{service.title}
							</h3>
							<p className="text-muted-foreground mb-8 leading-relaxed font-light">
								{service.description}
							</p>

							{/* Features */}
							<ul className="space-y-4">
								{service.features.map((feature, i) => (
									<li
										key={feature}
										className="flex items-start gap-3 transition-transform duration-300 group-hover:translate-x-1"
										style={{ transitionDelay: `${i * 50}ms` }}
									>
										<div className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-50">
											<Check className="h-2.5 w-2.5 text-green-600" />
										</div>
										<span className="text-muted-foreground text-sm font-medium">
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
