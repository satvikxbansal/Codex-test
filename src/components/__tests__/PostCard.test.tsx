import { render, screen } from '@testing-library/react';
import PostCard from '../PostCard';
import type { PostListItem } from '@/lib/posts';

describe('PostCard', () => {
  const post: PostListItem = {
    slug: 'test-post',
    title: 'Testing Post Card',
    summary: 'A quick smoke test for the post card component.',
    publishedAt: '2024-03-21',
    tags: ['testing', 'ui'],
  };

  it('renders essential metadata', () => {
    render(<PostCard post={post} />);

    expect(screen.getByRole('heading', { name: post.title })).toBeInTheDocument();
    expect(screen.getByText(/testing/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: `Read ${post.title}` })).toHaveAttribute(
      'href',
      `/blog/${post.slug}`,
    );
  });
});
