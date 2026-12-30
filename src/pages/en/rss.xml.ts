import { getRssString } from '@astrojs/rss';
import { APP_BLOG } from 'astrowind:config';
import { fetchPosts } from '~/utils/blog';

export const GET = async () => {
  if (!APP_BLOG.isEnabled) return new Response(null, { status: 404 });

  const site = new URL('/en/', import.meta.env.SITE);
  const posts = await fetchPosts();
  const rss = await getRssString({
    title: 'TSu Energy | Insights',
    description: 'Weekly energy briefings and research from TSu Energy. Articles are in Chinese.',
    site,
    items: posts.map((post) => ({
      link: new URL(`${post.permalink}/`, site).href,
      title: post.title,
      description: post.excerpt,
      pubDate: post.publishDate,
    })),
    trailingSlash: true,
  });

  return new Response(rss, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
