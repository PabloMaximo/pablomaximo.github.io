import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'writing'>;

export async function getPosts() {
  const posts = await getCollection('writing', ({ data }) => !data.draft || import.meta.env.DEV || import.meta.env.SHOW_DRAFTS === "true");
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function minutes(post: Post) {
  return Math.max(1, Math.ceil((post.body?.trim().split(/\s+/).length ?? 0) / 210));
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric'
  });
}
