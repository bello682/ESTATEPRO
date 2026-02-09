// components/FloatingContact.tsx
"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	MessageSquare,
	X,
	Phone,
	Mail,
	MessageCircle,
	Calendar,
} from "lucide-react";

interface ContactOptionProps {
	icon: React.ReactNode;
	title: string;
	desc: string;
	href: string;
	onClick?: () => void;
}

export default function FloatingContact() {
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		// MATCHED: Now listens for "openContactModal"
		const handleOpen = () => setIsOpen(true);
		window.addEventListener("openContactModal", handleOpen);
		return () => window.removeEventListener("openContactModal", handleOpen);
	}, []);

	const handleBookInspection = () => {
		const phoneNumber = "2348083948842";
		const message = encodeURIComponent(
			"Hello EstatePro, I would like to book a physical inspection for one of your verified properties.",
		);
		window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
	};

	return (
		<>
			<motion.div
				drag
				dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
				whileDrag={{ scale: 1.1 }}
				className="fixed bottom-10 right-10 z-[100] cursor-grab active:cursor-grabbing"
			>
				<button
					onClick={() => setIsOpen(true)}
					className="bg-gold text-white p-5 rounded-full shadow-2xl hover:bg-opacity-90 transition-colors flex items-center justify-center"
				>
					<MessageSquare size={30} />
				</button>
			</motion.div>

			<AnimatePresence>
				{isOpen && (
					<div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							onClick={() => setIsOpen(false)}
							className="absolute inset-0 bg-navy-900/80 backdrop-blur-sm"
						/>

						<motion.div
							initial={{ scale: 0.9, opacity: 0, y: 20 }}
							animate={{ scale: 1, opacity: 1, y: 0 }}
							exit={{ scale: 0.9, opacity: 0, y: 20 }}
							className="relative bg-white w-full max-w-lg overflow-hidden rounded-sm shadow-2xl"
						>
							<div className="bg-navy-900 p-8 text-white relative">
								<button
									onClick={() => setIsOpen(false)}
									className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
								>
									<X size={24} />
								</button>
								<h3 className="text-2xl font-bold">Global Advisory</h3>
								<p className="text-gold text-sm tracking-widest uppercase mt-2 font-semibold">
									Contact our expert team
								</p>
							</div>

							<div className="p-8 grid grid-cols-1 gap-4">
								{/* Email Option */}
								<ContactOption
									icon={<Mail size={20} />}
									title="Email Us"
									desc="belloadetayo14@gmail.com"
									href="mailto:belloadetayo14@gmail.com"
								/>

								{/* WhatsApp Option - Using the correct wa.me link */}
								<ContactOption
									icon={<MessageCircle size={20} />}
									title="WhatsApp Chat"
									desc="+234 808 394 8842"
									href="https://wa.me/2348083948842"
								/>

								{/* Phone Option */}
								<ContactOption
									icon={<Phone size={20} />}
									title="Direct Call"
									desc="+234 808 394 8842"
									href="tel:+2348083948842"
								/>

								{/* Internal Link Option - Closes the toggle on click */}
								<ContactOption
									icon={<Calendar size={20} />}
									title="Book Inspection"
									desc="Schedule a private viewing"
									href="#contact"
									onClick={handleBookInspection}
								/>
							</div>
						</motion.div>
					</div>
				)}
			</AnimatePresence>
		</>
	);
}

function ContactOption({
	icon,
	title,
	desc,
	href,
	onClick,
}: ContactOptionProps) {
	return (
		<a
			href={href}
			onClick={onClick}
			className="flex items-center gap-5 p-4 border border-gray-100 hover:border-gold/50 hover:bg-gray-50 transition-all group"
		>
			<div className="w-12 h-12 bg-navy-900 flex items-center justify-center text-gold transition-colors group-hover:bg-gold group-hover:text-navy-900">
				{icon}
			</div>
			<div>
				<h4 className="font-bold text-navy-900 leading-none mb-1 group-hover:text-gold transition-colors">
					{title}
				</h4>
				<p className="text-gray-500 text-sm">{desc}</p>
			</div>
		</a>
	);
}
