import { formatDate, getPublishedPosts, getReadingTime } from '../lib/posts';
import { withBase } from '../lib/url';

export async function GET() {
  const posts = await getPublishedPosts();

  const index = posts.map((post) => ({
    slug: post.id,
    title: post.data.title,
    description: post.data.description,
    tags: post.data.tags,
    date: `${formatDate(post.data.pubDate, 'short')}, ${post.data.pubDate.getUTCFullYear()}`,
    readingTime: getReadingTime(post.body).label,
    url: withBase(`/writing/${post.id}`),
  }));

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}
