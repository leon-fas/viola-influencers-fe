import { MapPin, TrendingUp, Users } from 'lucide-react'
import { DecorativeStar } from '@/components/decorations/DecorativeElements'
import IndonesiaMap from './IndonesiaMap'

const categoryData = [
	{ name: 'Lifestyle', percentage: 20, color: 'bg-viola-purple' },
	{ name: 'Fashion', percentage: 17, color: 'bg-viola-purple/70' },
	{ name: 'Beauty', percentage: 16, color: 'bg-primary' },
	{ name: 'Foodie', percentage: 13, color: 'bg-viola-mint' },
	{ name: 'Family', percentage: 11, color: 'bg-viola-mint/70' },
]

const locationData = [
	{ region: 'West Java', percentage: 25 },
	{ region: 'Jakarta', percentage: 18 },
	{ region: 'East Java', percentage: 12 },
	{ region: 'Yogyakarta', percentage: 9 },
	{ region: 'Central Java', percentage: 9 },
	{ region: 'Others', percentage: 27 },
]

const Insights = () => {
	return (
		<section
			id="insights"
			className="from-viola-purple-soft/30 to-background relative overflow-hidden bg-gradient-to-b py-24"
		>
			<DecorativeStar className="text-viola-yellow animate-spin-slow absolute top-32 right-[10%] h-5 w-5" />

			<div className="relative container mx-auto">
				<div className="mx-auto mb-16 max-w-3xl text-center">
					<span className="bg-viola-yellow text-foreground mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold">
						<TrendingUp className="h-4 w-4" />
						DATA DRIVEN INSIGHTS
					</span>
					<h2 className="font-display text-foreground mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">
						Connecting you with{' '}
						<span className="text-primary italic">Real People</span>
					</h2>
					<div className="bg-card border-border text-muted-foreground inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm">
						<MapPin className="h-4 w-4" />
						100,000+ Creators across Indonesia
					</div>
				</div>

				{/* Main Grid */}
				<div className="grid gap-6 lg:grid-cols-3">
					{/* Top Categories - Large Card */}
					<div className="bg-card border-border shadow-card rounded-3xl border p-8 lg:col-span-2">
						<div className="mb-8 flex items-center justify-between">
							<h3 className="font-display text-foreground flex items-center gap-3 text-xl font-bold">
								<TrendingUp className="text-viola-purple h-5 w-5" />
								Top Categories
							</h3>
							<span className="text-muted-foreground bg-muted rounded-full px-3 py-1 text-sm">
								Most Active
							</span>
						</div>

						<div className="space-y-6">
							{categoryData.map((category) => (
								<div key={category.name} className="flex items-center gap-4">
									<span className="text-foreground w-20 text-sm font-medium">
										{category.name}
									</span>
									<div className="bg-muted h-4 flex-1 overflow-hidden rounded-full">
										<div
											className={`h-full rounded-full ${category.color} transition-all duration-1000`}
											style={{ width: `${category.percentage * 4}%` }}
										/>
									</div>
									<span className="text-muted-foreground w-12 text-right text-sm">
										{category.percentage}%
									</span>
								</div>
							))}
						</div>
					</div>

					{/* Right Column - Gender & Age */}
					<div className="space-y-6">
						{/* Gender Card */}
						<div className="bg-card border-border shadow-card rounded-3xl border p-6">
							<div className="mb-4 flex items-center justify-between">
								<h3 className="font-display text-foreground text-lg font-bold">
									Gender
								</h3>
								<Users className="text-viola-coral h-5 w-5" />
							</div>

							{/* Donut Chart */}
							<div className="relative mx-auto h-40 w-40">
								<svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
									{/* Background circle */}
									<circle
										cx="50"
										cy="50"
										r="40"
										fill="none"
										stroke="hsl(220 90% 60%)"
										strokeWidth="12"
										strokeDasharray="251.2"
										strokeDashoffset="203.5"
									/>
									{/* Female portion */}
									<circle
										cx="50"
										cy="50"
										r="40"
										fill="none"
										stroke="hsl(340 75% 60%)"
										strokeWidth="12"
										strokeDasharray="251.2"
										strokeDashoffset="47.7"
										className="origin-center"
									/>
								</svg>
								<div className="absolute inset-0 flex flex-col items-center justify-center">
									<span className="font-display text-foreground text-3xl font-bold">
										81%
									</span>
									<span className="text-viola-coral text-xs font-semibold uppercase">
										Female
									</span>
								</div>
							</div>
						</div>

						{/* Age Group Card */}
						<div className="bg-card border-border shadow-card rounded-3xl border p-6">
							<div className="mb-4 flex items-center justify-between">
								<h3 className="font-display text-foreground text-lg font-bold">
									Age Group
								</h3>
								<Users className="text-viola-purple h-5 w-5" />
							</div>

							{/* Donut Chart */}
							<div className="relative mx-auto h-40 w-40">
								<svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
									{/* Millennials portion */}
									<circle
										cx="50"
										cy="50"
										r="40"
										fill="none"
										stroke="hsl(280 70% 50%)"
										strokeWidth="12"
										strokeDasharray="251.2"
										strokeDashoffset="123.1"
									/>
									{/* Gen Z portion */}
									<circle
										cx="50"
										cy="50"
										r="40"
										fill="none"
										stroke="hsl(165 60% 60%)"
										strokeWidth="12"
										strokeDasharray="251.2"
										strokeDashoffset="123.1"
										strokeLinecap="round"
										style={{
											transform: 'rotate(183deg)',
											transformOrigin: 'center',
										}}
									/>
								</svg>
								<div className="absolute inset-0 flex flex-col items-center justify-center">
									<span className="font-display text-foreground text-3xl font-bold">
										51%
									</span>
									<span className="text-viola-mint text-xs font-semibold uppercase">
										Gen Z
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Geographic Distribution - Full Width */}
				<div className="bg-card border-border shadow-card mt-6 rounded-3xl border p-8">
					<div className="mb-6 flex items-center justify-between">
						<h3 className="font-display text-foreground flex items-center gap-3 text-xl font-bold">
							<MapPin className="text-primary h-5 w-5" />
							Geographic Distribution
						</h3>
					</div>

					<div className="grid items-center gap-8 lg:grid-cols-2">
						{/* Indonesia Map */}
						<div className="relative">
							<IndonesiaMap className="h-auto w-full" />
						</div>

						{/* Location Stats */}
						<div className="space-y-4">
							{locationData.map((location, index) => (
								<div key={location.region} className="flex items-center gap-4">
									<span className="text-foreground w-28 text-sm font-medium">
										{location.region}
									</span>
									<div className="bg-muted h-3 flex-1 overflow-hidden rounded-full">
										<div
											className="h-full rounded-full transition-all duration-1000"
											style={{
												width: `${location.percentage * 3}%`,
												backgroundColor:
													index === 0
														? 'hsl(var(--primary))'
														: index === 1
															? 'hsl(var(--viola-yellow))'
															: index === 2
																? 'hsl(var(--viola-mint))'
																: index === 3
																	? 'hsl(var(--viola-coral))'
																	: index === 4
																		? 'hsl(var(--viola-purple))'
																		: 'hsl(var(--muted-foreground) / 0.4)',
											}}
										/>
									</div>
									<span className="text-muted-foreground w-10 text-right text-sm">
										{location.percentage}%
									</span>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Insights
