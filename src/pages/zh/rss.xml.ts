import { getRssString } from '@astrojs/rss';
import { APP_BLOG } from 'astrowind:config';
import { fetchPosts } from '~/utils/blog';

export const GET = async () => {
  if (!APP_BLOG.isEnabled) return new Response(null, { status: 404 });

  const site = new URL('/zh/', import.meta.env.SITE);
  const posts = await fetchPosts();
  const rss = await getRssString({
    title: '天苏能源 | 天苏专栏',
    description: '天苏十条与天苏辑录的能源资讯和研究文章。',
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
