import Image from 'next/image';
import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';

export default async function HomePage() {
  const posts = await getAllPosts();
  const latest = posts.slice(0, 3);

  return (
    <>
      <section className="grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-400">Product Engineer</p>
          <h1 className="text-4xl font-bold text-slate-50 md:text-5xl">
            Hi, I’m Alex. I craft thoughtful web experiences.
          </h1>
          <p className="max-w-xl text-lg text-slate-300">
            I’m a full-stack developer focused on building accessible, performant web products. I blend
            delightful design with robust engineering to deliver user-centric solutions.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/blog"
              className="rounded-full bg-teal-500 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/40 transition hover:bg-teal-400"
            >
              Read the blog
            </Link>
            <Link
              href="mailto:hello@example.com"
              className="rounded-full border border-slate-700 px-5 py-2 text-sm font-semibold text-slate-200 transition hover:border-teal-500 hover:text-teal-300"
            >
              Get in touch
            </Link>
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-full border border-slate-800 shadow-lg shadow-slate-900/60">
          <Image src="/images/profile.svg" alt="Alex portrait" fill priority className="object-cover" />
        </div>
      </section>

      <section className="mt-24 grid gap-6 md:grid-cols-3">
        {[
          {
            title: 'Frontend craftsmanship',
            body: 'TypeScript, React, and Tailwind come together to produce fluid interfaces with micro-interactions.',
          },
          {
            title: 'Backend dependability',
            body: 'From Node APIs to serverless platforms, I design resilient systems ready for scale.',
          },
          {
            title: 'Content-first storytelling',
            body: 'MDX-powered articles make it easy to share learnings with rich visuals and components.',
          },
        ].map((item) => (
          <article key={item.title} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-inner shadow-slate-950/30">
            <h3 className="text-lg font-semibold text-slate-50">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.body}</p>
          </article>
        ))}
      </section>

      <section className="mt-24 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-slate-50">Latest posts</h2>
          <Link href="/blog" className="text-sm text-teal-400 hover:text-teal-300">
            View all
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {latest.map((post) => (
            <PostCard key={post.slug} post={post} layout="compact" />
          ))}
        </div>
      </section>
    </>
  );
}
