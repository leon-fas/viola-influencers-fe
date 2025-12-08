import { useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import {
	DecorativeSparkle,
	DecorativeStar,
} from '@/components/decorations/DecorativeElements'
import { Button } from '@/components/ui/button'

const Contact = () => {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		company: '',
		message: '',
	})

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		console.log('Form submitted:', formData)
	}

	return (
		<section id="contact" className="relative overflow-hidden py-24">
			{/* Background */}
			<div className="bg-foreground absolute inset-0" />

			{/* Decorative elements */}
			<DecorativeStar className="text-primary animate-spin-slow absolute top-20 left-[15%] h-6 w-6" />
			<DecorativeSparkle className="text-viola-yellow animate-pulse-soft absolute right-[20%] bottom-24 h-8 w-8" />

			{/* Soft blob shapes */}
			<div className="bg-primary/20 absolute top-0 right-0 h-96 w-96 rounded-full blur-3xl" />
			<div className="bg-viola-yellow/10 absolute bottom-0 left-0 h-80 w-80 rounded-full blur-3xl" />

			<div className="relative container mx-auto">
				<div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-2 lg:gap-12">
					{/* Left Content */}
					<div className="text-background">
						<span className="bg-primary text-primary-foreground mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium">
							<span className="bg-primary-foreground h-1.5 w-1.5 rounded-full" />
							Get In Touch
						</span>
						<h2 className="font-display mb-6 text-3xl font-bold md:text-4xl lg:text-5xl">
							Let's Discuss Your Next Big Move!
						</h2>
						<p className="text-background/70 mb-10 text-lg">
							Ready to grow your brand with the power of creators? Our team is
							here to help you create impactful campaigns.
						</p>

						{/* Contact Info */}
						<div className="space-y-4">
							<div className="bg-background/5 border-background/10 flex items-start gap-4 rounded-2xl border p-5">
								<div className="bg-primary flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl">
									<MapPin className="text-primary-foreground h-6 w-6" />
								</div>
								<div>
									<h4 className="mb-1 font-semibold">Visit Us</h4>
									<p className="text-background/60 text-sm">
										Jl. Sisingamangaraja No.21, RT.1/RW.4, Gunung,
										<br />
										Kec. Kby. Baru, Jakarta Selatan 12120
									</p>
								</div>
							</div>

							<div className="grid grid-cols-2 gap-4">
								<div className="bg-background/5 border-background/10 flex items-center gap-3 rounded-2xl border p-4">
									<div className="bg-viola-yellow flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl">
										<Mail className="text-foreground h-5 w-5" />
									</div>
									<div>
										<p className="text-sm font-medium">Email Us</p>
										<p className="text-background/60 text-xs">hello@viola.id</p>
									</div>
								</div>

								<div className="bg-background/5 border-background/10 flex items-center gap-3 rounded-2xl border p-4">
									<div className="bg-viola-mint flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl">
										<Phone className="text-foreground h-5 w-5" />
									</div>
									<div>
										<p className="text-sm font-medium">Call Us</p>
										<p className="text-background/60 text-xs">
											+62 21 1234 5678
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Right - Form */}
					<div className="bg-card text-foreground rounded-3xl p-7 shadow-lg">
						<h3 className="font-display mb-6 text-2xl font-bold">
							Start Your Campaign
						</h3>

						<form onSubmit={handleSubmit} className="space-y-4">
							<div>
								<label className="text-muted-foreground mb-2 block text-sm font-medium">
									Full Name
								</label>
								<input
									type="text"
									value={formData.name}
									onChange={(e) =>
										setFormData({ ...formData, name: e.target.value })
									}
									className="bg-muted border-border focus:border-primary focus:ring-primary/20 w-full rounded-xl border px-4 py-3.5 transition-all outline-none focus:ring-2"
									placeholder="John Doe"
									required
								/>
							</div>

							<div>
								<label className="text-muted-foreground mb-2 block text-sm font-medium">
									Email Address
								</label>
								<input
									type="email"
									value={formData.email}
									onChange={(e) =>
										setFormData({ ...formData, email: e.target.value })
									}
									className="bg-muted border-border focus:border-primary focus:ring-primary/20 w-full rounded-xl border px-4 py-3.5 transition-all outline-none focus:ring-2"
									placeholder="john@company.com"
									required
								/>
							</div>

							<div>
								<label className="text-muted-foreground mb-2 block text-sm font-medium">
									Company Name
								</label>
								<input
									type="text"
									value={formData.company}
									onChange={(e) =>
										setFormData({ ...formData, company: e.target.value })
									}
									className="bg-muted border-border focus:border-primary focus:ring-primary/20 w-full rounded-xl border px-4 py-3.5 transition-all outline-none focus:ring-2"
									placeholder="Your Company"
								/>
							</div>

							<div>
								<label className="text-muted-foreground mb-2 block text-sm font-medium">
									Message
								</label>
								<textarea
									value={formData.message}
									onChange={(e) =>
										setFormData({ ...formData, message: e.target.value })
									}
									className="bg-muted border-border focus:border-primary focus:ring-primary/20 w-full resize-none rounded-xl border px-4 py-3.5 transition-all outline-none focus:ring-2"
									rows={4}
									placeholder="Tell us about your campaign goals..."
									required
								/>
							</div>

							<Button type="submit" variant="pop" size="lg" className="w-full">
								Send Message
								<Send size={18} />
							</Button>
						</form>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Contact
