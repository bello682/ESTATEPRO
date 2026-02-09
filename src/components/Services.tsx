// components/Services.tsx
import React from "react";
import {
	Home,
	Key,
	HardHat,
	TrendingUp,
	Landmark,
	LucideIcon,
} from "lucide-react";

// 1. Define the interface so TypeScript knows an 'icon' is a Lucide component
interface ServiceItem {
	title: string;
	icon: LucideIcon; // This tells TS to expect a Lucide component
	desc: string;
}

const services: ServiceItem[] = [
	{
		title: "Buy Properties",
		icon: Home, // Pass the component reference, not <Home />
		desc: "Find your dream home in our exclusive international listings.",
	},
	{
		title: "Lease Management",
		icon: Key,
		desc: "Professional leasing services for luxury apartments and villas.",
	},
	{
		title: "Custom Build",
		icon: HardHat,
		desc: "End-to-end architectural and construction management.",
	},
	{
		title: "Investment Portfolio",
		icon: TrendingUp,
		desc: "Data-driven real estate investment advisory.",
	},
	{
		title: "Asset Liquidation",
		icon: Landmark,
		desc: "Strategic selling for high-net-worth property assets.",
	},
];

export default function Services() {
	return (
		<section id="services" className="py-24 bg-white px-6">
			<div className="max-w-7xl mx-auto text-center mb-16">
				<span className="text-gold font-bold tracking-[0.3em] uppercase text-xs">
					Our Expertise
				</span>
				<h2 className="text-navy-900 text-4xl md:text-5xl font-bold mt-3">
					Specialized Services
				</h2>
			</div>

			<div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
				{services.map((service, idx) => {
					// 2. Extract the component reference
					const Icon = service.icon;

					return (
						<div
							key={idx}
							className="group p-8 border border-gray-100 hover:bg-navy-900 transition-all duration-500 text-center rounded-sm"
						>
							<div className="w-16 h-16 bg-gray-50 text-gold mx-auto mb-6 flex items-center justify-center rounded-full group-hover:bg-gold group-hover:text-white transition-all">
								{/* 3. Render it directly as a component with the size prop */}
								<Icon size={32} strokeWidth={1.5} />
							</div>
							<h3 className="text-navy-900 font-bold mb-3 group-hover:text-white transition-colors">
								{service.title}
							</h3>
							<p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors">
								{service.desc}
							</p>
						</div>
					);
				})}
			</div>
		</section>
	);
}
