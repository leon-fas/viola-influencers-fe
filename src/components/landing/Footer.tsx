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
						<img
							src="/static/images/viola-logo-primary.svg"
							alt="viola logo"
							className="h-20 w-auto"
						/>
						<p className="text-muted-foreground max-w-sm text-center text-sm md:text-left">
							Creator-powered marketing for social commerce.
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
				</div>
			</div>
		</footer>
	)
}

export default Footer
