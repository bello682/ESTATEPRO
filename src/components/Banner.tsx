"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, X, ArrowRight, CheckCircle } from "lucide-react";

const campaigns = [
	{
		tag: "Verified Investment",
		title: "Prime Land in Epe & Ibeju-Lekki",
		desc: "Secure properties with authentic C of O. We handle all documentation and Governor's Consent verification.",
		longDesc:
			"Investing in the New Lagos corridor requires diligence. Our team ensures every plot is free from 'Omonile' issues and government acquisition. We provide a full search report from the Land Registry before you commit a single Naira.",
		image:
			"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000",
		features: [
			"Certificate of Occupancy",
			"Physical Allocation",
			"Land Registry Verification",
		],
	},
	{
		tag: "Luxury Advisory",
		title: "Ikoyi & Victoria Island Penthouses",
		desc: "Exclusive off-market listings for high-net-worth investors looking for 15% annual rental yield.",
		longDesc:
			"Our premium portfolio includes fully serviced apartments in Lagos' most secure zones. We bridge the gap for investors by providing facility management and tenant vetting, ensuring your asset remains pristine and profitable.",
		image:
			"https://images.unsplash.com/photo-1600607687940-c52fb0729a5c?auto=format&fit=crop&q=80&w=2000",
		features: [
			"High Rental Yield",
			"24/7 Power & Security",
			"Professional Management",
		],
	},
	{
		tag: "Capital City Assets",
		title: "Diplomatic Real Estate in Abuja",
		desc: "Premium residential and commercial assets in Maitama, Asokoro, and Guzape with guaranteed appreciation.",
		longDesc:
			"Abuja real estate offers a stability unlike any other market. We specialize in properties within the 'Diplomatic Blue Zone,' ensuring high-profile tenancy and long-term capital gains for institutional and private investors.",
		image:
			"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000",
		features: [
			"Maitama/Asokoro Exclusive",
			"Diplomatic Tenancy",
			"Secure Land Title",
		],
	},
	{
		tag: "Short-let Cashflow",
		title: "Luxury Short-let Portfolios",
		desc: "Earn up to 25% ROI annually by investing in high-demand serviced apartments for the tourism & business sector.",
		longDesc:
			"With the rise of the 'Returnee' culture and business travel, short-let apartments in Lekki Phase 1 and VI are outperforming traditional rentals. We provide a turnkey solution: we buy, furnish, and manage the bookings for you.",
		image:
			"https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=2000",
		features: [
			"Daily/Monthly Income",
			"Full Furnishing Service",
			"25% Target ROI",
		],
	},
	{
		tag: "Diaspora Shield",
		title: "Secure Off-Plan Developments",
		desc: "Buying from abroad? We act as your eyes and ears on-site, ensuring developers stick to timelines and quality.",
		longDesc:
			"Avoid the 'family-managed' project traps. We vet developers based on their delivery track record. Our 'Diaspora Shield' service includes monthly drone video updates and structural integrity reports by independent engineers.",
		image:
			"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000",
		features: [
			"Vetted Developers",
			"Monthly Video Reports",
			"Structural Audit",
		],
	},
];

export default function Banner() {
	const [index, setIndex] = useState(0);
	const [isModalOpen, setIsModalOpen] = useState(false);

	useEffect(() => {
		if (isModalOpen) return;
		const timer = setInterval(() => {
			setIndex((prev) => (prev + 1) % campaigns.length);
		}, 6000);
		return () => clearInterval(timer);
	}, [isModalOpen]);

	const current = campaigns[index];

	return (
		<section className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-navy-900">
			<AnimatePresence mode="wait">
				<motion.div
					key={index}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 1 }}
					className="absolute inset-0 block"
				>
					{/* Background */}
					<div
						className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] scale-110"
						style={{
							backgroundImage: `url('${current.image}')`,
							transform: isModalOpen ? "scale(1)" : "scale(1.1)",
						}}
					/>
					<div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

					{/* Content */}
					<div className="relative h-full max-w-7xl mx-auto px-8 flex flex-col justify-center">
						<div className="max-w-2xl space-y-6">
							<motion.div
								initial={{ x: -20, opacity: 0 }}
								animate={{ x: 0, opacity: 1 }}
								className="flex items-center gap-2 text-gold"
							>
								<ShieldCheck size={20} />
								<span className="font-bold tracking-[0.3em] text-xs uppercase">
									{current.tag}
								</span>
							</motion.div>

							<motion.h2
								initial={{ y: 20, opacity: 0 }}
								animate={{ y: 0, opacity: 1 }}
								className="text-4xl md:text-6xl font-bold text-white leading-tight"
							>
								{current.title}
							</motion.h2>

							<motion.p className="text-gray-300 text-lg md:text-xl font-light">
								{current.desc}
							</motion.p>

							<button
								onClick={() => setIsModalOpen(true)}
								className="bg-gold text-navy-900 px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white transition-all flex items-center gap-3 w-fit"
							>
								Verify Service Details <ArrowRight size={18} />
							</button>
						</div>
					</div>
				</motion.div>
			</AnimatePresence>

			{/* Pagination */}
			<div className="absolute bottom-10 left-8 flex gap-4">
				{campaigns.map((_, i) => (
					<button
						key={i}
						onClick={() => setIndex(i)}
						className={`h-1 transition-all duration-500 ${i === index ? "w-16 bg-gold" : "w-8 bg-white/30"}`}
					/>
				))}
			</div>

			{/* LEGACY POPUP (MODAL) */}
			<AnimatePresence>
				{isModalOpen && (
					<div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							onClick={() => setIsModalOpen(false)}
							className="absolute inset-0 bg-black/80 backdrop-blur-md"
						/>
						<motion.div
							initial={{ scale: 0.9, opacity: 0, y: 20 }}
							animate={{ scale: 1, opacity: 1, y: 0 }}
							exit={{ scale: 0.9, opacity: 0, y: 20 }}
							className="relative bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl"
						>
							<button
								onClick={() => setIsModalOpen(false)}
								className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
							>
								<X size={24} className="text-navy-900" />
							</button>

							<div className="p-8 md:p-12">
								<span className="text-gold font-bold text-xs uppercase tracking-tighter">
									Official Advisory
								</span>
								<h3 className="text-3xl font-bold text-navy-900 mt-2 mb-6">
									{current.title}
								</h3>

								<p className="text-gray-600 leading-relaxed mb-8 text-lg">
									{current.longDesc}
								</p>

								<div className="grid gap-4 mb-8">
									{current.features.map((feat, i) => (
										<div
											key={i}
											className="flex items-center gap-3 text-navy-900 font-semibold"
										>
											<CheckCircle className="text-green-600" size={20} />
											{feat}
										</div>
									))}
								</div>

								<div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
									<p className="text-sm text-gray-500 italic">
										*EstatePro confirms that all featured properties undergo a
										3-step legal verification process before being listed.
									</p>
								</div>
							</div>
						</motion.div>
					</div>
				)}
			</AnimatePresence>
		</section>
	);
}
