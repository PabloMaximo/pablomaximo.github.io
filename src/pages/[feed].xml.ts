import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { description } from '../profile';
import { getPosts } from '../posts';

export function getStaticPaths() {
  return import.meta.env.SITE ? [{params: {feed: 'rss'}}] : [];
}

export const GET: APIRoute = async ({site}) => {
  const posts = await getPosts();
  return rss({
    title: 'Pablo Máximo — Writing',
    description,
    site: site!,
    items: posts.filter(post => !post.data.draft).map(({data, id}) => ({
      title: data.title,
      description: data.description,
      link: '/writing/' + id + '/',
      pubDate: data.date,
      categories: [data.topic],
    }))
  });
};
