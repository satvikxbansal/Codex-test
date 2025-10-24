import type { Metadata } from 'next';
import { getAllPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts on building polished web products with modern tooling.',
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="space-y-10">
      <header className="space-y-4">
        <h1 className="text-4xl font-bold text-slate-50">Blog</h1>
        <p className="text-lg text-slate-300">
          Essays, changelogs, and working notes on design systems, developer experience, and shipping delightful
          software.
        </p>
      </header>

      <div className="grid gap-8">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
