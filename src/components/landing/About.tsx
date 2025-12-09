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
import { SectionBadge } from '@/components/ui/section-badge'

const stats = [
	{
		icon: Users,
		value: 60000,
		suffix: '+',
		label: 'Creators',
		subtext: 'Nano to Mega',
		iconBg: 'bg-gradient-to-br from-purple-500 to-indigo-600 shadow-purple-200',
	},
	{
		icon: Eye,
		value: 150,
		suffix: 'M+',
		label: 'Total Reach',
		subtext: 'Monthly impressions',
		iconBg: 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-orange-200',
	},
	{
		icon: MousePointerClick,
		value: 15,
		suffix: 'M+',
		label: 'Product Clicks',
		subtext: 'Conversion driven',
		iconBg: 'bg-gradient-to-br from-emerald-400 to-teal-500 shadow-emerald-200',
	},
	{
		icon: Zap,
		value: 500,
		suffix: '+',
		label: 'Campaigns',
		subtext: 'Successfully completed',
		iconBg: 'bg-gradient-to-br from-pink-400 to-rose-500 shadow-pink-200',
	},
	{
		icon: Database,
		value: 2.5,
		suffix: 'B+',
		label: 'Data Points',
		subtext: 'Available insights',
		iconBg: 'bg-gradient-to-br from-violet-400 to-purple-500 shadow-violet-200',
	},
	{
		icon: Clock,
		value: 24,
		suffix: '/7',
		label: 'Live Commerce',
		subtext: 'Always on',
		iconBg: 'bg-gradient-to-br from-sky-400 to-blue-500 shadow-sky-200',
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
					<SectionBadge variant="lime">Who We Are</SectionBadge>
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
							className="bg-card group border-border/50 relative rounded-3xl border p-6 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] md:p-8"
							style={{ animationDelay: `${index * 0.1}s` }}
						>
							<div className="relative">
								<div
									className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg transition-transform duration-500 group-hover:scale-110 ${stat.iconBg}`}
								>
									<stat.icon className="h-6 w-6 text-white" />
								</div>

								<AnimatedCounter end={stat.value} suffix={stat.suffix} />

								<div className="mt-2">
									<div className="text-foreground font-semibold">
										{stat.label}
									</div>
									<div className="text-muted-foreground text-sm">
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
						<img
							src="/static/images/badge-tiktok-shop.svg"
							alt="TikTok Shop Partner"
							className="h-10"
						/>
					</div>
					<div className="bg-card border-border shadow-card flex items-center gap-3 rounded-full border px-5 py-3">
						<img
							src="/static/images/badge-tiktok-marketing.svg"
							alt="TikTok Marketing Partner"
							className="h-10"
						/>
					</div>
				</div>
			</div>
		</section>
	)
}

export default About
