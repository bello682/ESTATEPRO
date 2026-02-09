// app/page.tsx
import Navbar from "../components/Navbar";
import HeroSlider from "../components/HeroSlider";
import PropertyGrid from "../components/PropertyGrid";
import Services from "../components/Services";
import FAQ from "../components/FAQ";
import FloatingContact from "../components/FloatingContact";
import Banner from "../components/Banner";

export default function Home() {
	return (
		<main className="relative bg-white antialiased">
			<Navbar />

			{/* Hero Section */}
			<HeroSlider />

			{/* Services Section (Buy, Sell, Lease, Build, Invest) */}
			<Services />

			{/* Dynamic Banner Section - Now moved to its own component for reusability */}
			<Banner />

			{/* Featured Properties Section */}
			<PropertyGrid />

			{/* About Section */}
			<section
				id="about"
				className="py-24 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center"
			>
				<div className="relative">
					<img
						src="https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&w=800&q=80"
						alt="Office Interior"
						className="rounded-3xl shadow-2xl z-10 relative"
					/>
					<div className="absolute -bottom-6 -right-6 w-64 h-64 bg-gold -z-0 rounded-3xl opacity-20"></div>
				</div>
				<div>
					<h2 className="text-4xl font-bold text-navy-900 mb-8">
						Redefining Global <br />
						<span className="text-gold font-light">Real Estate Standards</span>
					</h2>
					<p className="text-gray-600 mb-8 text-lg leading-relaxed">
						With offices in 12 countries, we bridge the gap between local market
						expertise and global capital. Our data-driven approach ensures every
						investment is backed by rigorous analysis.
					</p>
					<div className="space-y-4">
						{[
							"Global Portfolio Management",
							"Exclusive Off-Market Access",
							"Bilingual Advisory Support",
						].map((item, idx) => (
							<div key={idx} className="flex items-center gap-3">
								<div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center">
									<div className="w-2 h-2 rounded-full bg-gold"></div>
								</div>
								<span className="font-medium text-navy-900">{item}</span>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* FAQ Section */}
			<FAQ />

			{/* Footer Section */}
			<footer className="bg-navy-900 text-white pt-20 pb-10 px-6">
				<div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
					<div className="space-y-4">
						<h3 className="text-2xl font-bold italic tracking-tighter">
							ESTATE<span className="text-gold">PRO</span>
						</h3>
						<p className="text-gray-400 text-sm">
							Providing world-class real estate services.
						</p>
					</div>
					<div>
						<h4 className="font-bold mb-6 text-gold uppercase text-xs tracking-widest">
							Quick Links
						</h4>
						<ul className="space-y-3 text-gray-400 text-sm">
							<li>
								<a
									href="#properties"
									className="hover:text-gold transition-colors"
								>
									Latest Properties
								</a>
							</li>
							<li>
								<a
									href="#services"
									className="hover:text-gold transition-colors"
								>
									Our Services
								</a>
							</li>
							<li>
								<a href="#faq" className="hover:text-gold transition-colors">
									General FAQ
								</a>
							</li>
						</ul>
					</div>
					{/* <div>
						<h4 className="font-bold mb-6 text-gold uppercase text-xs tracking-widest">
							Offices
						</h4>
						<ul className="space-y-3 text-gray-400 text-sm">
							<li>New York City, NY</li>
							<li>London, United Kingdom</li>
							<li>Dubai, UAE</li>
						</ul>
					</div> */}
					<div>
						<h4 className="font-bold mb-6 text-gold uppercase text-xs tracking-widest">
							Newsletter
						</h4>
						<div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
							<input
								type="email"
								placeholder="Email Address"
								className="bg-transparent px-3 py-2 text-sm w-full outline-none"
							/>
							<button className="bg-gold text-navy-900 px-4 py-2 rounded text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors">
								Join
							</button>
						</div>
					</div>
				</div>
				<div className="border-t border-white/10 pt-8 text-center text-xs text-gray-500">
					<p>© 2026 EstatePro International. All Rights Reserved.</p>
				</div>
			</footer>

			{/* Draggable Contact Widget */}
			<FloatingContact />
		</main>
	);
}
