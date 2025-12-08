import { useEffect, useRef, useState } from 'react'
import {
	Clock,
	Database,
	Eye,
	MousePointerClick,
	Users,
	Zap,
} from 'lucide-react'
import {
	DecorativeSparkle,
	DecorativeStar,
} from '@/components/decorations/DecorativeElements'

const stats = [
	{
		icon: Users,
		value: 60000,
		suffix: '+',
		label: 'Creators',
		subtext: 'Nano to Mega',
		color: 'bg-primary text-primary-foreground',
	},
	{
		icon: Eye,
		value: 150,
		suffix: 'M+',
		label: 'Total Reach',
		subtext: 'Monthly impressions',
		color: 'bg-viola-yellow-soft',
	},
	{
		icon: MousePointerClick,
		value: 15,
		suffix: 'M+',
		label: 'Product Clicks',
		subtext: 'Conversion driven',
		color: 'bg-viola-mint-soft',
	},
	{
		icon: Zap,
		value: 500,
		suffix: '+',
		label: 'Campaigns',
		subtext: 'Successfully completed',
		color: 'bg-viola-coral-soft',
	},
	{
		icon: Database,
		value: 2.5,
		suffix: 'B+',
		label: 'Data Points',
		subtext: 'Available insights',
		color: 'bg-viola-purple-soft',
	},
	{
		icon: Clock,
		value: 24,
		suffix: '/7',
		label: 'Live Commerce',
		subtext: 'Always on',
		color: 'bg-card',
	},
]

const AnimatedCounter = ({
	end,
	suffix,
	duration = 2000,
}: {
	end: number
	suffix: string
	duration?: number
}) => {
	const [count, setCount] = useState(0)
	const [isVisible, setIsVisible] = useState(false)
	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setIsVisible(true)
				}
			},
			{ threshold: 0.3 }
		)

		if (ref.current) {
			observer.observe(ref.current)
		}

		return () => observer.disconnect()
	}, [])

	useEffect(() => {
		if (!isVisible) return

		let startTime: number
		const startValue = 0

		const animate = (currentTime: number) => {
			if (!startTime) startTime = currentTime
			const progress = Math.min((currentTime - startTime) / duration, 1)

			const easeOutQuart = 1 - Math.pow(1 - progress, 4)
			const currentValue = startValue + (end - startValue) * easeOutQuart

			setCount(currentValue)

			if (progress < 1) {
				requestAnimationFrame(animate)
			}
		}

		requestAnimationFrame(animate)
	}, [isVisible, end, duration])

	const displayValue =
		end < 100 ? count.toFixed(1) : Math.floor(count).toLocaleString()

	return (
		<div ref={ref} className="font-display text-3xl font-bold md:text-4xl">
			{displayValue}
			{suffix}
		</div>
	)
}

const About = () => {
	return (
		<section id="about" className="relative overflow-hidden py-24">
			{/* Decorative elements */}
			<DecorativeStar className="text-primary animate-spin-slow absolute top-20 right-[15%] h-5 w-5" />
			<DecorativeSparkle className="text-viola-yellow animate-pulse-soft absolute bottom-32 left-[12%] h-6 w-6" />

			<div className="relative container mx-auto">
				<div className="mx-auto mb-16 max-w-3xl text-center">
					<span className="bg-viola-lime-soft text-foreground mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium">
						<span className="bg-primary h-1.5 w-1.5 rounded-full" />
						Who We Are
					</span>
					<h2 className="font-display text-foreground mb-6 text-3xl font-bold md:text-4xl lg:text-5xl">
						Seamless Market Penetration
					</h2>
					<p className="text-muted-foreground text-lg">
						We are an expert agency managing a massive network of nano, micro,
						and macro Key Opinion Consumers (KOCs) across diverse personas. We
						connect brands with authentic voices to drive meaningful engagement.
					</p>
				</div>

				{/* Stats Grid - Bento Style */}
				<div className="mb-16 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
					{stats.map((stat, index) => (
						<div
							key={stat.label}
							className={`group relative rounded-3xl p-6 md:p-8 ${stat.color} border-border/50 shadow-card hover:shadow-soft border transition-all duration-300 hover:-translate-y-1`}
							style={{ animationDelay: `${index * 0.1}s` }}
						>
							<div className="relative">
								<div
									className={`h-12 w-12 rounded-2xl ${stat.color === 'bg-primary text-primary-foreground' ? 'bg-primary-foreground/20' : 'bg-foreground/5'} mb-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
								>
									<stat.icon
										className={`h-6 w-6 ${stat.color === 'bg-primary text-primary-foreground' ? 'text-primary-foreground' : 'text-foreground'}`}
									/>
								</div>

								<AnimatedCounter end={stat.value} suffix={stat.suffix} />

								<div className="mt-2">
									<div className="font-semibold">{stat.label}</div>
									<div
										className={`text-sm ${stat.color === 'bg-primary text-primary-foreground' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}
									>
										{stat.subtext}
									</div>
								</div>
							</div>
						</div>
					))}
				</div>

				{/* Partner Badges */}
				<div className="flex flex-wrap justify-center gap-4">
					<div className="bg-card border-border shadow-card flex items-center gap-3 rounded-full border px-5 py-3">
						<div className="bg-foreground flex h-8 w-8 items-center justify-center rounded-full">
							<span className="text-background text-xs font-bold">TT</span>
						</div>
						<span className="text-foreground font-medium">
							TikTok Shop Partner
						</span>
					</div>
					<div className="bg-card border-border shadow-card flex items-center gap-3 rounded-full border px-5 py-3">
						<div className="bg-primary flex h-8 w-8 items-center justify-center rounded-full">
							<span className="text-primary-foreground text-xs font-bold">
								TT
							</span>
						</div>
						<span className="text-foreground font-medium">
							TikTok Marketing Partner
						</span>
					</div>
				</div>
			</div>
		</section>
	)
}

export default About
