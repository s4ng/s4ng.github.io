import { getCollection, type CollectionEntry } from 'astro:content';
import { toSlug } from './utils';

export type Post = CollectionEntry<'blog'>;
export type Part = CollectionEntry<'seriesPart'>;

/** The series folder a part lives in, e.g. `2024-08-24-design-patterns`. */
export function seriesSlugOf(part: Part): string {
  return part.id.split('/')[0];
}

export function postUrl(post: Post): string {
  return `/blog/${toSlug(post.id)}/`;
}

export function partUrl(part: Part): string {
  return `/blog/${part.id}/`;
}

/**
 * Every series post with its parts in reading order. Throws if a part sits in
 * a folder that is not a series post, so a stray file fails the build instead
 * of silently vanishing from the site.
 */
export async function getSeries() {
  const posts = await getCollection('blog');
  const parts = await getCollection('seriesPart');

  const series = posts
    .filter((p) => p.data.type === 'series')
    .map((post) => ({
      post,
      parts: parts
        .filter((part) => seriesSlugOf(part) === toSlug(post.id))
        .sort((a, b) => a.data.order - b.data.order),
    }));

  for (const part of parts) {
    if (!series.some((s) => toSlug(s.post.id) === seriesSlugOf(part))) {
      throw new Error(
        `"${part.id}.md" is not inside a series post: give its folder's index.md \`type: series\`.`
      );
    }
  }

  return series;
}
