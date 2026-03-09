// components/Navbar.tsx
"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Home, Calendar } from "lucide-react";

const navLinks = [
	{ name: "Home", href: "#home" },
	{ name: "About", href: "#about" },
	{ name: "Services", href: "#services" },
	{ name: "Properties", href: "#properties" },
	{ name: "FAQ", href: "#faq" },
	{ name: "Contact", href: "#contact" },
];

export default function Navbar() {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 20);
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	// NEW: Logic to trigger the FloatingContact modal
	const handleContactClick = (e: React.MouseEvent, linkName: string) => {
		if (linkName === "Contact") {
			e.preventDefault(); // Stop page jump
			setIsMobileMenuOpen(false); // Close mobile menu if open
			window.dispatchEvent(new Event("openContactModal")); // Send the signal
		}
	};

	const handleBookInspection = () => {
		const phoneNumber = "2348083948842";
		const message = encodeURIComponent(
			"Hello EstatePro, I would like to book a physical inspection for one of your verified properties.",
		);
		window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
	};


	// 1. Define this function inside your Navbar component
const closeMenuAndNavigate = (e: React.MouseEvent, link: { name: string, href: string }) => {
    // Handle the Contact Modal logic first
    handleContactClick(e, link.name);

    // Close the mobile menu for EVERY link click
    setIsMobileMenuOpen(false);

    // Optional: If you aren't using a global smooth-scroll CSS, 
    // you can add window.scrollTo logic here for the href.
};

	return (
		<nav
			className={`fixed w-full z-50 transition-all duration-500 ${
				isScrolled
					? "bg-navy-900/95 backdrop-blur-md py-4 shadow-2xl"
					: "bg-transparent py-7"
			}`}
		>
			<div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
				<div className="flex items-center gap-2 cursor-pointer group">
					<div className="bg-gold p-2 rounded-sm transform group-hover:rotate-12 transition-transform">
						<Home className="text-navy-900" size={24} />
					</div>
					<span className="text-white font-heading font-bold text-2xl tracking-tight">
						ESTATE<span className="text-gold">PRO</span>
					</span>
				</div>

				{/* Desktop Links */}
				<div className="hidden md:flex items-center gap-10">
					{navLinks.map((link) => (
						<a
							key={link.name}
							href={link.href}
							onClick={(e) => handleContactClick(e, link.name)}
							className="text-white/80 hover:text-gold transition-colors text-sm font-medium uppercase tracking-widest"
						>
							{link.name}
						</a>
					))}
					<button
						onClick={handleBookInspection}
						className="bg-gold hover:bg-white text-navy-900 px-6 py-2.5 rounded-sm font-bold transition-all duration-300 uppercase text-xs flex items-center gap-2"
					>
						<Calendar size={14} />
						Book Inspection
					</button>
				</div>

				<button
					className="md:hidden text-white"
					onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
				>
					{isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
				</button>
			</div>

			{/* Mobile Menu */}
			{isMobileMenuOpen && (
				<div className="md:hidden absolute top-full left-0 w-full bg-navy-900 border-t border-white/10 animate-in slide-in-from-top duration-300">
					<div className="flex flex-col p-8 space-y-6">
						{navLinks.map((link) => (
							<a
								key={link.name}
								href={link.href}
								onClick={(e) =>
									// handleContactClick(e, link.name)
									closeMenuAndNavigate(e, link)
								}
								className="text-white text-lg font-medium border-b border-white/5 pb-2"
							>
								{link.name}
							</a>
						))}
					</div>
				</div>
			)}
		</nav>
	);
}
