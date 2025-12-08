import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Navbar = () => {
	const [isScrolled, setIsScrolled] = useState(false)
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 20)
		}
		window.addEventListener('scroll', handleScroll)
		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	const navLinks = [
		{ label: 'About', href: '#about' },
		{ label: 'Services', href: '#services' },
		{ label: 'Insights', href: '#insights' },
		{ label: 'Case Studies', href: '#case-studies' },
		{ label: 'Contact', href: '#contact' },
	]

	return (
		<nav
			className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
				isScrolled
					? 'bg-card/25 shadow-soft py-3 backdrop-blur-md'
					: 'bg-transparent py-5'
			}`}
		>
			<div className="container mx-auto flex items-center justify-between">
				<a href="#" className="flex items-center gap-2">
					<div className="bg-primary flex h-10 w-10 items-center justify-center rounded-xl">
						<span className="font-display text-primary-foreground text-lg font-bold">
							V
						</span>
					</div>
					<span className="font-display text-foreground text-xl font-bold">
						Viola
					</span>
				</a>

				{/* Desktop Navigation */}
				<div className="bg-card/80 border-border shadow-card hidden items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-sm md:flex">
					{navLinks.map((link) => (
						<a
							key={link.label}
							href={link.href}
							className="text-muted-foreground hover:text-foreground hover:bg-muted rounded-full px-4 py-2 text-sm font-medium transition-all"
						>
							{link.label}
						</a>
					))}
				</div>

				<div className="hidden items-center gap-3 md:flex"></div>

				{/* Mobile Menu Button */}
				<button
					className="text-foreground p-2 md:hidden"
					onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
				>
					{isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
				</button>
			</div>

			{/* Mobile Menu */}
			{isMobileMenuOpen && (
				<div className="bg-card/95 border-border animate-slide-up absolute top-full right-0 left-0 border-b backdrop-blur-md md:hidden">
					<div className="container flex flex-col gap-2 py-4">
						{navLinks.map((link) => (
							<a
								key={link.label}
								href={link.href}
								className="text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl px-4 py-3 text-base font-medium transition-colors"
								onClick={() => setIsMobileMenuOpen(false)}
							>
								{link.label}
							</a>
						))}
					</div>
				</div>
			)}
		</nav>
	)
}

export default Navbar
