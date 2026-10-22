import type { ReactNode } from 'react';

// Two media blocks side by side, e.g. an embed next to a figure;
// stacks once the column gets too narrow. Like MediaSplit, the collapse point
// is a container query, so it follows the reading column's width.
export function Columns({ children }: { children: ReactNode }) {
  return (
    <div className="columns">
      <div className="columns__grid">{children}</div>
    </div>
  );
}
