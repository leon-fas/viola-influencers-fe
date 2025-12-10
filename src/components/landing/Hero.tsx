import { ArrowRight, Play } from 'lucide-react'
import {
	DecorativeArrow,
	DecorativePlus,
	DecorativeSparkle,
	DecorativeStar,
} from '@/components/decorations/DecorativeElements'
import { Button } from '@/components/ui/button'

const Hero = () => {
	return (
		<section className="relative flex min-h-screen items-center justify-center overflow-hidden">
			{/* Soft gradient background */}
			<div className="bg-gradient-hero bg-dots absolute inset-0" />

			{/* Decorative elements */}
			<DecorativeStar className="text-primary animate-spin-slow absolute top-32 left-[15%] h-6 w-6" />
			<DecorativeSparkle className="text-viola-yellow animate-pulse-soft absolute top-48 right-[20%] h-8 w-8" />
			<DecorativePlus className="text-viola-mint animate-float absolute bottom-40 left-[10%] h-5 w-5" />
			<DecorativeArrow className="text-foreground/20 animate-wiggle absolute top-1/3 right-[8%] h-16 w-16" />

			{/* Soft blob shapes */}
			<div className="bg-viola-purple-soft absolute top-1/4 -left-20 h-80 w-80 rounded-full opacity-60 blur-3xl" />
			<div className="bg-viola-purple-soft absolute -right-20 bottom-1/4 h-80 w-80 rounded-full opacity-60 blur-3xl" />
			<div className="bg-viola-purple-soft absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl" />

			<div className="relative z-10 container pt-24 pb-16">
				<div className="mx-auto max-w-4xl text-center">
					{/* Badge */}
					<div className="bg-card border-border shadow-card animate-slide-up mb-8 inline-flex items-center gap-2 rounded-full border px-5 py-2.5">
						<img
							src="/static/icons/icon-tiktok.svg"
							alt="TikTok Partner Badge"
							className="size-5 w-auto"
						/>
						<span className="text-foreground text-sm font-medium">
							Official TikTok Partner
						</span>
					</div>

					{/* Headline */}
					<h1 className="animate-slide-up mb-6 font-serif text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
						<span className="text-foreground">
							Creator{' '}
							<span className="from-viola-coral to-viola-yellow bg-linear-to-r bg-clip-text font-sans font-black tracking-tighter text-transparent">
								Powered
							</span>
						</span>
						<br />
						<span className="relative inline-block">
							<span className="text-gradient">Marketing</span>
							<svg
								className="absolute -bottom-2 left-0 w-full"
								viewBox="0 0 200 12"
								fill="none"
							>
								<path
									d="M2 8C50 2 150 2 198 8"
									stroke="hsl(var(--viola-purple))"
									strokeWidth="4"
									strokeLinecap="round"
								/>
							</svg>
						</span>
						<span className="text-foreground"> for</span>
						<br />
						<span className="text-foreground">Social Commerce</span>
						{/* Creator{' '}
						<span className="from-viola-purple to-viola-coral bg-linear-to-r bg-clip-text font-sans font-black tracking-tighter text-transparent">
							Powered
						</span>{' '}
						<br />
						<span className="relative inline-block">
							Marketing
							<svg
								className="text-pop-green/50 absolute -bottom-1 left-0 h-3 w-full"
								viewBox="0 0 100 10"
								preserveAspectRatio="none"
							>
								<path
									d="M0 5 Q 50 10 100 5"
									stroke="currentColor"
									strokeWidth="8"
									fill="none"
								/>
							</svg>
						</span>{' '}
						for Social Commerce */}
					</h1>

					{/* Subheadline */}
					<p className="text-muted-foreground animate-slide-up-delayed mx-auto mb-10 max-w-2xl text-lg md:text-xl">
						{/* nanti bikin jadi changing text */}
						Effortlessly connect, manage, and succeed with impactful campaigns.
						We bridge the gap between brands and{' '}
						<span className="text-foreground font-semibold">
							60,000+ authentic voices
						</span>{' '}
						across Indonesia.
					</p>

					{/* CTAs */}
					<div className="animate-slide-up-delayed mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
						<Button variant="pop" size="xl">
							Start Your Campaign
							<ArrowRight size={20} />
						</Button>
						<Button variant="pill" size="xl">
							<div className="bg-viola-coral-soft mr-1 flex h-8 w-8 items-center justify-center rounded-full">
								<Play
									size={14}
									className="text-viola-coral ml-0.5"
									fill="currentColor"
								/>
							</div>
							View Case Studies
						</Button>
					</div>
				</div>
			</div>

			{/* Scroll indicator */}
			<div className="animate-bounce-soft absolute bottom-8 left-1/2 -translate-x-1/2">
				<div className="border-foreground/20 flex h-12 w-8 items-start justify-center rounded-full border-2 p-2">
					<div className="bg-foreground/30 h-3 w-1.5 animate-pulse rounded-full" />
				</div>
			</div>
		</section>
	)
}

export default Hero
