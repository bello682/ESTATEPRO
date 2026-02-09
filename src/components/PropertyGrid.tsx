"use client";
import React from "react";
import { motion } from "framer-motion";
import {
	ShieldCheck,
	HardHat,
	Landmark,
	ArrowUpRight,
	Building2,
	Globe,
} from "lucide-react";

const portfolios = [
	{
		id: 1,
		title: "Luxury Residential Development",
		description:
			"We specialize in modern, high-end residential architecture that redefines luxury living in Nigeria.",
		icon: <HardHat className="text-gold" size={24} />,
		image:
			"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
		category: "CONSTRUCTION",
	},
	{
		id: 2,
		title: "Commercial Real Estate",
		description:
			"Providing premium office spaces and retail hubs designed for maximum business productivity.",
		icon: <Building2 className="text-gold" size={24} />,
		image:
			"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
		category: "ACQUISITION",
	},
	{
		id: 3,
		title: "Secure Land Banking",
		description:
			"Verified land opportunities with guaranteed C-of-O and high appreciation potential for investors.",
		icon: <ShieldCheck className="text-gold" size={24} />,
		image:
			"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
		category: "INVESTMENT",
	},
];

const handleBookInspection = () => {
	const phoneNumber = "2348083948842";
	const message = encodeURIComponent(
		"Hello EstatePro, I would like to work with your company.",
	);
	window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
};

export default function PropertyGrid() {
	return (
		<section id="properties" className="py-24 bg-white">
			<div className="max-w-7xl mx-auto px-6">
				<div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
					<div className="max-w-2xl">
						<span className="text-[#D4AF37] font-bold tracking-[0.3em] uppercase text-xs">
							Our Capabilities
						</span>
						<h2 className="text-[#001233] text-4xl md:text-5xl font-bold mt-4">
							Global Standards, <br /> Local Expertise
						</h2>
						<p className="text-gray-600 mt-6 text-lg">
							We don&apos;t just sell property; we deliver excellence. Our
							portfolio represents the quality of service and international
							standards we bring to the Nigerian market.
						</p>
					</div>
					<button
						className="bg-[#001233] text-white px-8 py-4 flex items-center gap-3 group hover:bg-[#D4AF37] transition-all duration-300"
						onClick={handleBookInspection}
					>
						Work With Us
						<ArrowUpRight
							size={20}
							className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
						/>
					</button>
				</div>

				{/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{portfolios.map((item) => (
						<motion.div
							key={item.id}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							className="group relative overflow-hidden bg-[#001233]"
						> */}
				{/* Image with Dark Overlay */}
				{/* <div className="relative h-[450px] w-full overflow-hidden">
								<img
									src={item.image}
									alt={item.title}
									className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-50"
								/> */}

				{/* Top Label */}
				{/* <div className="absolute top-6 left-6 border border-white/30 backdrop-blur-md px-4 py-1 text-white text-[10px] font-bold tracking-widest uppercase">
									{item.category}
								</div> */}

				{/* Content Overlay */}
				{/* <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
									<div className="mb-4 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
										{item.icon}
									</div>
									<h3 className="text-white text-2xl font-bold mb-3">
										{item.title}
									</h3>
									<p className="text-white/70 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
										{item.description}
									</p>
									<div className="h-1 w-12 bg-[#D4AF37] group-hover:w-full transition-all duration-500" />
								</div>
							</div>
						</motion.div>
					))}
				</div>  */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{portfolios.map((item) => (
						<motion.div
							key={item.id}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							className="group relative overflow-hidden bg-[#001233]"
						>
							{/* Image with Dark Overlay */}
							<div className="relative h-[450px] w-full overflow-hidden">
								<img
									src={item.image}
									alt={item.title}
									// Added 'md:group-hover' so scaling only happens on desktop
									className="w-full h-full object-cover transition-transform duration-700 md:group-hover:scale-110 opacity-70 md:group-hover:opacity-50"
								/>

								{/* Top Label */}
								<div className="absolute top-6 left-6 border border-white/30 backdrop-blur-md px-4 py-1 text-white text-[10px] font-bold tracking-widest uppercase z-10">
									{item.category}
								</div>

								{/* Content Overlay */}
								{/* FIX: Removed 'translate-y-8' by default for mobile, added 'md:' prefix so transition only hides it on desktop */}
								<div className="absolute inset-0 flex flex-col justify-end p-8 transition-transform duration-500 md:translate-y-8 md:group-hover:translate-y-0">
									{/* Icon - Made visible on mobile by default using opacity-100 md:opacity-0 */}
									<div className="mb-4 transform transition-transform duration-500 opacity-100 md:opacity-0 md:-translate-y-4 md:group-hover:translate-y-0 md:group-hover:opacity-100">
										{item.icon}
									</div>

									<h3 className="text-white text-2xl font-bold mb-3">
										{item.title}
									</h3>

									{/* Description - Made visible on mobile by default */}
									<p className="text-white/70 text-sm leading-relaxed mb-6 transition-opacity duration-500 opacity-100 md:opacity-0 md:group-hover:opacity-100">
										{item.description}
									</p>

									{/* Progress Bar - Full width on mobile, animated on desktop */}
									<div className="h-1 bg-[#D4AF37] w-full md:w-12 md:group-hover:w-full transition-all duration-500" />
								</div>
							</div>
						</motion.div>
					))}
				</div>

				{/* Trust Badges for Nigeria */}
				<div className="mt-20 pt-10 border-t border-gray-100 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
					<div className="flex items-center gap-3 justify-center">
						<Globe size={20} />{" "}
						<span className="font-bold text-xs uppercase tracking-tighter">
							Verified Titles
						</span>
					</div>
					<div className="flex items-center gap-3 justify-center">
						<Landmark size={20} />{" "}
						<span className="font-bold text-xs uppercase tracking-tighter">
							Legal Protection
						</span>
					</div>
					<div className="flex items-center gap-3 justify-center">
						<ShieldCheck size={20} />{" "}
						<span className="font-bold text-xs uppercase tracking-tighter">
							Secure Investing
						</span>
					</div>
					<div className="flex items-center gap-3 justify-center">
						<Building2 size={20} />{" "}
						<span className="font-bold text-xs uppercase tracking-tighter">
							Quality Builds
						</span>
					</div>
				</div>
			</div>
		</section>
	);
}
