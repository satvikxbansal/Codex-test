import type { ComponentType } from 'react';

export type PostMetadata = {
  title: string;
  publishedAt: string;
  summary: string;
  tags?: string[];
};

export type PostListItem = PostMetadata & {
  slug: string;
};

type PostModule = {
  metadata?: PostMetadata;
  default: ComponentType;
};

type PostImport = () => Promise<PostModule>;

const postImports: Record<string, PostImport> = {
  'building-with-next': () => import('@/content/posts/building-with-next.mdx'),
  'shaping-content-workflows': () => import('@/content/posts/shaping-content-workflows.mdx'),
  'orchestrating-design-systems': () => import('@/content/posts/orchestrating-design-systems.mdx'),
};

export async function getAllPosts(): Promise<PostListItem[]> {
  const entries = await Promise.all(
    Object.entries(postImports).map(async ([slug, resolver]) => {
      const mod = await resolver();
      const metadata = mod.metadata ?? {
        title: slug,
        publishedAt: new Date().toISOString(),
        summary: 'Article metadata missing. Update the MDX frontmatter.',
      };

      return {
        slug,
        ...metadata,
      } satisfies PostListItem;
    }),
  );

  return entries.sort((left, right) => {
    const leftTime = new Date(left.publishedAt).getTime();
    const rightTime = new Date(right.publishedAt).getTime();
    return rightTime - leftTime;
  });
}

export function getPostSlugs(): string[] {
  return Object.keys(postImports);
}

export async function getPostModule(slug: string): Promise<PostModule | null> {
  const resolver = postImports[slug];
  if (!resolver) {
    return null;
  }

  return resolver();
}
