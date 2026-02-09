// components/HeroSlider.tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, MapPin } from "lucide-react";
import Link from "next/link";

const slides = [
	{
		id: 1,
		image:
			"https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=80",
		title: "Expert Property Sales",
		subtitle: "Professional brokerage and asset liquidation services.",
		price: "SELL WITH US",
	},
	{
		id: 2,
		image:
			"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=80",
		title: "Prime Real Estate Acquisition",
		subtitle: "Helping you find the perfect land or home in Nigeria.",
		price: "BUY WITH US",
	},
	{
		id: 3,
		image:
			"https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1920&q=80",
		title: "Modern Building & Construction",
		subtitle: "From foundation to finish, we build to international standards.",
		price: "BUILD WITH US",
	},
	{
		id: 4,
		image:
			"https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1920&q=80",
		title: "Strategic Wealth Investment",
		subtitle: "High-yield real estate investment opportunities for you.",
		price: "INVEST WITH US",
	},
	{
		id: 5,
		image:
			"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
		title: "Premium Leasing Services",
		subtitle: "Managing luxury rentals and corporate leases expertly.",
		price: "LEASE WITH US",
	},
	{
		id: 6,
		image:
			"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80",
		title: "Legal & Advisory Support",
		subtitle: "Verified documentation and secure property transactions.",
		price: "SECURE & LEGAL",
	},
];

export default function HeroSlider() {
	const [current, setCurrent] = useState(0);

	const WHATSAPP_NUMBER = "+2348083948842"; // Replace with your actual WhatsApp number
	const WHATSAPP_MESSAGE = encodeURIComponent(
		"Hello, I am interested in your property services.",
	);

	// Simplified Navigation
	const handleNext = () => {
		setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
	};

	const handlePrev = () => {
		setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
	};

	// Fix: Use a stable effect with a simple interval
	useEffect(() => {
		const timer = setInterval(() => {
			handleNext();
		}, 8000);
		return () => clearInterval(timer);
	}, []); // Empty dependency array ensures this only runs once on mount

	return (
		<section
			id="home"
			className="relative h-[100vh] w-full overflow-hidden bg-slate-950"
		>
			<AnimatePresence mode="wait">
				<motion.div
					key={current}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 1.5 }}
					className="absolute inset-0"
				>
					{/* Ken Burns Animation */}
					<motion.div
						initial={{ scale: 1.15 }}
						animate={{ scale: 1 }}
						transition={{ duration: 10, ease: "linear" }}
						className="absolute inset-0 bg-cover bg-center"
						style={{ backgroundImage: `url(${slides[current].image})` }}
					/>

					{/* Overlays */}
					<div className="absolute inset-0 bg-black/30" />
					<div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent md:bg-gradient-to-r md:from-slate-950/90 md:to-transparent" />

					{/* Responsive Content */}
					<div className="relative h-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center pt-20">
						<motion.div
							initial={{ y: -40, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							transition={{ delay: 0.5, duration: 0.8 }}
							className="max-w-3xl"
						>
							<span className="inline-block text-amber-400 font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs mb-4 border-l-2 border-amber-400 pl-4">
								Exclusive Property
							</span>

							<h1 className="text-white text-4xl sm:text-6xl md:text-8xl font-bold leading-[1.1] mb-6">
								{slides[current].title}
							</h1>

							<div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 mb-10">
								<p className="text-white/90 text-lg md:text-2xl flex items-center gap-2">
									<MapPin size={20} className="text-amber-400" />
									{slides[current].subtitle}
								</p>
								<span className="hidden md:block text-white/30">|</span>
								<p className="text-amber-400 text-2xl md:text-3xl font-light uppercase tracking-tight">
									{slides[current].price}
								</p>
							</div>

							<div className="flex flex-wrap gap-4">
								{/* <Link
									href={
										slides[current].id === 1
											? "/sell"
											: slides[current].id === 2
												? "/buy"
												: slides[current].id === 3
													? "/build"
													: slides[current].id === 4
														? "/invest"
														: slides[current].id === 5
															? "/lease"
															: "/legal"
									}
									className="bg-amber-500 hover:bg-white text-slate-950 px-8 py-4 font-bold transition-all uppercase text-xs tracking-widest inline-block"
								>
									View Details
								</Link> */}
								<a
									href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
									target="_blank"
									rel="noopener noreferrer"
									className="backdrop-blur-sm border border-white/30 hover:bg-white/10 text-white px-8 py-4 font-bold transition-all uppercase text-xs tracking-widest inline-block"
								>
									Contact Agent
								</a>
							</div>
						</motion.div>
					</div>
				</motion.div>
			</AnimatePresence>

			{/* Mobile-Friendly Navigation Arrows */}
			<div className="absolute bottom-10 right-6 md:bottom-16 md:right-12 flex gap-3 z-30">
				<button
					onClick={handlePrev}
					className="p-3 md:p-5 border border-white/20 text-white hover:bg-amber-500 hover:border-amber-500 transition-all rounded-full"
				>
					<ChevronLeft size={20} />
				</button>
				<button
					onClick={handleNext}
					className="p-3 md:p-5 border border-white/20 text-white hover:bg-amber-500 hover:border-amber-500 transition-all rounded-full"
				>
					<ChevronRight size={20} />
				</button>
			</div>

			{/* Pagination Progress Bars */}
			<div className="absolute bottom-0 left-0 w-full h-1.5 flex gap-1 z-30">
				{slides.map((_, i) => (
					<div key={i} className="flex-1 bg-white/10 overflow-hidden">
						<motion.div
							className="h-full bg-amber-500"
							initial={{ width: "0%" }}
							animate={{ width: current === i ? "100%" : "0%" }}
							transition={{ duration: current === i ? 8 : 0.5, ease: "linear" }}
						/>
					</div>
				))}
			</div>
		</section>
	);
}
