import About from '@/components/landing/About'
import Campaigns from '@/components/landing/Campaigns'
import CaseStudies from '@/components/landing/CaseStudies'
import Contact from '@/components/landing/Contact'
import Footer from '@/components/landing/Footer'
import Hero from '@/components/landing/Hero'
import Insights from '@/components/landing/Insights'
import LogoStrip from '@/components/landing/LogoStrip'
import Navbar from '@/components/landing/Navbar'
import Services from '@/components/landing/Services'

function App() {
	return (
		<main className="min-h-screen">
			<Navbar />
			<Hero />
			<LogoStrip />
			<About />
			<Services />
			<Insights />
			<Campaigns />
			<CaseStudies />
			<Contact />
			<Footer />
		</main>
	)
}

export default App
