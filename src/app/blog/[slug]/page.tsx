import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPostModule, getPostSlugs } from '@/lib/posts';
import { formatPostDate } from '@/lib/time';

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPostModule(params.slug);
  if (!post?.metadata) {
    return {
      title: 'Post not found',
    };
  }

  return {
    title: post.metadata.title,
    description: post.metadata.summary,
  } satisfies Metadata;
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPostModule(params.slug);

  if (!post) {
    notFound();
  }

  const Post = post.default;
  const metadata = post.metadata;

  return (
    <article className="space-y-8">
      {metadata && (
        <header className="space-y-2 border-b border-slate-800 pb-6">
          <p className="text-xs uppercase tracking-wide text-teal-400">{formatPostDate(metadata.publishedAt)}</p>
          <h1 className="text-4xl font-bold text-slate-50">{metadata.title}</h1>
          <p className="text-sm text-slate-300">{metadata.summary}</p>
          {metadata.tags && (
            <div className="mt-4 flex flex-wrap gap-2">
              {metadata.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-wide text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>
      )}
      <div className="prose prose-invert">
        <Post />
      </div>
    </article>
  );
}
