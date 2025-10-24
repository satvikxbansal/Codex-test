'use client';

import Link from 'next/link';
import type { PostListItem } from '@/lib/posts';
import { formatPostDate } from '@/lib/time';

type PostCardProps = {
  post: PostListItem;
  layout?: 'default' | 'compact';
};

export default function PostCard({ post, layout = 'default' }: PostCardProps) {
  const titleClass = layout === 'compact' ? 'text-lg' : 'text-xl';
  const summaryClass = layout === 'compact' ? 'text-sm' : 'text-base';

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/40 p-6" data-variant={layout}>
      <p className="text-xs uppercase tracking-wide text-teal-400">{formatPostDate(post.publishedAt)}</p>
      <h3 className={`mt-3 font-semibold text-slate-50 ${titleClass}`}>
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>
      <p className={`mt-2 text-slate-300 ${summaryClass}`}>{post.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags?.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>
      <Link
        href={`/blog/${post.slug}`}
        className="mt-auto pt-4 text-sm font-semibold text-teal-400 hover:text-teal-300"
        aria-label={`Read ${post.title}`}
      >
        Continue reading →
      </Link>
    </article>
  );
}
