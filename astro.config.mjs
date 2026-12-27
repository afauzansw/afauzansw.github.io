// @ts-check

import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import react from "@astrojs/react"

// https://astro.build/config
export default defineConfig({
	site: "https://afauzansw.github.io",
	integrations: [react()],
	vite: {
		optimizeDeps: { include: ["motion/react", "react-icons/si", "react-icons/fa6"] },
		plugins: [tailwindcss()],
	},
});
