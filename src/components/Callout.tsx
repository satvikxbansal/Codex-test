import type { PropsWithChildren } from 'react';

export default function Callout({ children }: PropsWithChildren) {
  return (
    <div className="my-6 rounded-2xl border border-teal-500/40 bg-teal-500/10 p-4 text-sm text-teal-100">
      {children}
    </div>
  );
}
