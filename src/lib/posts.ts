import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../site.config';

export type BlogPost = CollectionEntry<'blog'>;

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => {
    return import.meta.env.PROD ? !data.draft : true;
  });

  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
}

export function getWordCount(body: string | undefined): number {
  if (!body) return 0;
  const cleaned = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#*_~>\-\[\]()]/g, ' ')
    .trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

export function getReadingTime(body: string | undefined): {
  minutes: number;
  words: number;
  label: string;
} {
  const words = getWordCount(body);
  const minutes = Math.max(1, Math.round(words / 220));
  return {
    minutes,
    words,
    label: `${minutes} min read`,
  };
}

export function formatDate(date: Date, style: 'short' | 'long' = 'long'): string {
  if (style === 'short') {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: '2-digit',
      timeZone: 'UTC',
    }).format(date);
  }
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function getTagCounts(posts: BlogPost[]): Array<{ tag: string; count: number }> {
  const canonical = new Map<string, string>();
  const counts = new Map<string, number>();

  for (const tag of SITE.tags) {
    canonical.set(tag.toLowerCase(), tag);
    counts.set(tag, 0);
  }

  const extraTags: string[] = [];
  for (const post of posts) {
    for (const rawTag of post.data.tags) {
      const key = rawTag.toLowerCase();
      const label = canonical.get(key) ?? rawTag;
      if (!counts.has(label)) {
        canonical.set(key, label);
        counts.set(label, 0);
        extraTags.push(label);
      }
      counts.set(label, (counts.get(label) ?? 0) + 1);
    }
  }

  const ordered = [
    ...SITE.tags.map((tag) => ({ tag, count: counts.get(tag) ?? 0 })),
    ...extraTags
      .sort((a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0) || a.localeCompare(b))
      .map((tag) => ({ tag, count: counts.get(tag) ?? 0 })),
  ];

  return ordered;
}
