import { defineConfig } from '@inlang/paraglide-js'

export default defineConfig({
	outdir: './src/lib/paraglide',
	// Keep physical modules so Node-side Playwright specs can import
	// src/lib/paraglide/messages.js even after a Vite production build.
	outputStructure: 'message-modules',
	cookieSameSite: 'lax',
	cookieSecure: 'auto'
})
