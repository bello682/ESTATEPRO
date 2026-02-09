// components/FAQ.tsx
"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
	{
		q: "How do I start the property buying process?",
		a: "The first step is a consultation with our advisors to define your budget and lifestyle requirements. We then provide a curated shortlist of properties.",
	},
	{
		q: "What are the typical closing costs?",
		a: "Closing costs vary by region but generally range between 2% to 5% of the purchase price, covering taxes and legal fees.",
	},
	{
		q: "Do you offer international investment consulting?",
		a: "Yes, we have specialized teams in London, Dubai, and New York to handle cross-border transactions and tax compliance.",
	},
];

export default function FAQ() {
	const [open, setOpen] = useState<number | null>(0);

	return (
		<section id="faq" className="py-24 bg-gray-50 px-6">
			<div className="max-w-3xl mx-auto">
				<h2 className="text-navy text-4xl font-bold mb-12 text-center">
					Frequently Asked Questions
				</h2>
				<div className="space-y-4">
					{faqs.map((f, i) => (
						<div
							key={i}
							className="bg-white rounded-xl overflow-hidden border border-gray-200"
						>
							<button
								onClick={() => setOpen(open === i ? null : i)}
								className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 transition"
							>
								<span className="font-bold text-navy">{f.q}</span>
								{open === i ? (
									<Minus size={20} className="text-gold" />
								) : (
									<Plus size={20} className="text-gold" />
								)}
							</button>
							{open === i && (
								<div className="px-6 pb-6 text-gray-600 leading-relaxed animate-in fade-in slide-in-from-top-2">
									{f.a}
								</div>
							)}
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
