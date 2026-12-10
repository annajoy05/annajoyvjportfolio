import type { ReactNode } from "react";
import { toast } from "sonner";

/**
 * A real link when `url` is set; otherwise a button that says the link is on its way,
 * so no made-up URL ever ships.
 */
export function PlaceholderLink({
  url,
  name,
  className,
  children,
}: {
  url: string | null;
  name: string;
  className?: string;
  children: ReactNode;
}) {
  if (url) {
    return (
      <a href={url} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={className}
      onClick={() => toast(`${name} link coming soon`)}
    >
      {children}
    </button>
  );
}
