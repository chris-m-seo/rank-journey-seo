// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://www.rankjourneyseo.com',
	trailingSlash: 'always',
	// GitHub Pages cannot send a 301, so Astro writes a small redirect page instead.
	redirects: {
		'/about/': '/about-rank-journey-seo/',
	},
	integrations: [sitemap()],
	vite: {
		server: {
			fs: {
				allow: ['..'],
			},
		},
		build: {
			assetsInlineLimit: 0,
		},
	},
});
