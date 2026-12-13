import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Entries are edited through Keystatic (see keystatic.config.ts).
const pioneers = defineCollection({
	loader: glob({ pattern: '*.mdoc', base: './src/content/pioneers' }),
	schema: z.object({
		title: z.string(),
		intro: z.string(),
		image: z.string(),
		homepage: z.string().url(),
	}),
});

const players = defineCollection({
	loader: glob({ pattern: '*.mdoc', base: './src/content/players' }),
	schema: z.object({
		title: z.string(),
		image: z.string(),
		jerseyNum: z.number(),
		position: z.string(),
		year: z.string(),
		hometown: z.string()
	}),
});


export const collections = { pioneers, players };

