import type { MDXComponents } from 'mdx/types';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props) => <h1 className="text-3xl font-bold text-slate-50" {...props} />,
    h2: (props) => <h2 className="mt-10 text-2xl font-semibold text-slate-100" {...props} />,
    h3: (props) => <h3 className="mt-8 text-xl font-semibold text-slate-100" {...props} />,
    p: (props) => <p className="mt-4 leading-relaxed text-slate-300" {...props} />,
    ul: (props) => <ul className="mt-4 list-inside list-disc space-y-2 text-slate-300" {...props} />,
    ol: (props) => <ol className="mt-4 list-inside list-decimal space-y-2 text-slate-300" {...props} />,
    li: (props) => <li className="leading-relaxed" {...props} />,
    code: (props) => (
      <code className="rounded bg-slate-900 px-1.5 py-0.5 text-sm text-teal-300" {...props} />
    ),
    pre: (props) => (
      <pre
        className="mt-6 overflow-auto rounded-lg border border-slate-800 bg-slate-900 p-4 text-sm text-slate-200"
        {...props}
      />
    ),
    ...components,
  };
}
