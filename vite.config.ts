import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";

import { tanstackStart } from "@tanstack/react-start/plugin/vite";

import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const config = defineConfig({
	resolve: { tsconfigPaths: true },
	server: {
		proxy: {
			// Used when the mocks are off. Keeps the original host, because Django
			// compares it with the origin of the page before accepting a change.
			"/api": { target: "http://localhost:8000", changeOrigin: false },
			"/_allauth": { target: "http://localhost:8000", changeOrigin: false },
			// Where Google sends the user back to.
			"/accounts/": { target: "http://localhost:8000", changeOrigin: false },
		},
	},
	plugins: [devtools(), tailwindcss(), tanstackStart(), viteReact()],
});

export default config;
