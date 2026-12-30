import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
	define: {
		'process.env': {},
	},
	build: {
		target: 'es2022',
		outDir: '../dist/frontend',
		emptyOutDir: true,
		sourcemap: true,
	},
	plugins: [
		svelte(),
		VitePWA({
			registerType: 'autoUpdate',
			includeAssets: ['favicon.ico', 'apple-touch-icon-180x180.png', 'logo.svg'],
			manifest: {
				name: 'Linguistica',
				short_name: 'Linguistica',
				description: 'Words Mean Everything.',
				theme_color: '#af4b2f',
				icons: [
					{
						src: 'pwa-192x192.png',
						sizes: '192x192',
						type: 'image/png',
					},
					{
						src: 'pwa-512x512.png',
						sizes: '512x512',
						type: 'image/png',
					},
				],
			},
		}),
	],
});
