// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			colors: {
				// Primary color: Deep Navy
				navy: {
					900: "#020617", // Deepest
					800: "#0A192F",
					DEFAULT: "#112240",
				},
				// Accent color: Gold
				gold: {
					DEFAULT: "#C5A059",
					hover: "#B38F4D",
					light: "#DFBD83",
				},
			},
			fontFamily: {
				// Headings: Poppins, Body: Inter
				sans: ["Inter", "sans-serif"],
				heading: ["Poppins", "sans-serif"],
			},
		},
	},
	plugins: [],
};
export default config;
