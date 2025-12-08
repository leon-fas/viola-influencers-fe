import { Instagram, Linkedin, Twitter } from 'lucide-react'

const Footer = () => {
	const currentYear = new Date().getFullYear()

	const socialLinks = [
		{ icon: Instagram, href: '#', label: 'Instagram' },
		{ icon: Linkedin, href: '#', label: 'LinkedIn' },
		{ icon: Twitter, href: '#', label: 'Twitter' },
	]

	return (
		<footer className="bg-card border-border border-t py-12">
			<div className="container mx-auto">
				<div className="flex flex-col items-center justify-between gap-8 md:flex-row">
					{/* Brand */}
					<div className="flex flex-col items-center gap-4 md:items-start">
						<div className="flex items-center gap-2">
							<div className="bg-primary flex h-10 w-10 items-center justify-center rounded-xl">
								<span className="font-display text-primary-foreground text-lg font-bold">
									V
								</span>
							</div>
							<span className="font-display text-foreground text-xl font-bold">
								Viola
							</span>
						</div>
						<p className="text-muted-foreground max-w-sm text-center text-sm md:text-left">
							Creator-powered marketing for the social commerce era.
						</p>
					</div>

					{/* Social Links */}
					<div className="flex gap-2">
						{socialLinks.map((social) => (
							<a
								key={social.label}
								href={social.href}
								className="bg-muted hover:bg-primary hover:text-primary-foreground flex h-10 w-10 items-center justify-center rounded-xl transition-colors"
								aria-label={social.label}
							>
								<social.icon className="h-5 w-5" />
							</a>
						))}
					</div>
				</div>

				{/* Bottom Bar */}
				<div className="border-border mt-8 flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row">
					<p className="text-muted-foreground text-sm">
						© {currentYear} Viola Influencers. All rights reserved.
					</p>
					<div className="flex items-center gap-2">
						<span className="text-muted-foreground text-sm">
							Official Partner of
						</span>
						<div className="bg-foreground text-background flex items-center gap-2 rounded-full px-3 py-1.5">
							<span className="text-xs font-semibold">TikTok</span>
						</div>
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer
