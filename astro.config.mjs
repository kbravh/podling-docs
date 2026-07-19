// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://podl.ing',
	integrations: [
		starlight({
			title: 'Podling',
			description: 'A local-first AudioBookShelf client for Android',
			logo: {
				src: './src/assets/podling-logo.svg',
				replacesTitle: true,
			},
			favicon: '/podling-logo.png',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/kbravh/podling-docs' }],
			sidebar: [
				{ label: 'Home', slug: '' },
				{ label: 'Connecting to your server', slug: 'connecting' },
				{ label: 'Privacy Policy', slug: 'privacy' },
				{ label: 'Data Deletion', slug: 'data-deletion' },
			],
		}),
	],
});
