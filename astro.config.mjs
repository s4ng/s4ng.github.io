// @ts-check
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import remarkMermaid from './src/lib/remark-mermaid.mjs';
import { blogLastmod } from './src/lib/blog-dates.mjs';

// Resolved once at config load; the sitemap integration reuses it per URL.
const lastmod = blogLastmod();

// The old 학습기록 section (/study) was folded into the blog: keep its
// already-shared URLs working.
const studyRedirects = {
  '/study': '/',
  '/study/java/jvm-lecture': '/blog/2022-06-04-jvm-lecture/',
  ...Object.fromEntries(
    [
      ['java/effective-java', '2023-06-24-effective-java'],
      ['design-patterns', '2024-08-24-design-patterns'],
    ].flatMap(([from, to]) => [
      ...fs
        .readdirSync(`src/content/blog/${to}`)
        .filter((f) => f.endsWith('.md') && f !== 'index.md')
        .map((f) => {
          const name = f.replace(/\.md$/, '').toLowerCase();
          return [`/study/${from}/${name}`, `/blog/${to}/${name}/`];
        }),
    ])
  ),
};

// https://astro.build/config
export default defineConfig({
  site: 'https://s4ng.github.io',
  redirects: studyRedirects,
  integrations: [
    sitemap({
      serialize(item) {
        const date = lastmod.get(new URL(item.url).pathname);
        if (date) item.lastmod = date.toISOString();
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [remarkMermaid],
    shikiConfig: {
      // Both themes are emitted inline; global.css picks the dark one when the
      // page is in dark mode.
      themes: {
        light: 'github-light',
        dark: 'material-theme-darker',
      },
      wrap: true,
    },
  },
});
