"use client";

import type { MouseEvent, ReactNode } from "react";

function selectDestination(event: MouseEvent<HTMLDetailsElement>) {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!(event.target instanceof Element)) return;

  const href = event.target.closest("a")?.getAttribute("href");
  if (!href?.startsWith("#")) return;

  const destination = document.getElementById(href.slice(1));
  if (!destination) return;

  event.currentTarget.open = false;
  // Let the browser handle fragment scrolling and history.
  destination.focus({ preventScroll: true });
}

export function MobileNavigation({ children }: { children: ReactNode }) {
  return (
    <details
      className="mobile-navigation"
      onClick={selectDestination}
      onKeyDown={(event) => {
        const menu = event.currentTarget;
        if (event.key !== "Escape" || !menu.open) return;

        event.preventDefault();
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }}
    >
      <summary aria-label="Toggle navigation">
        <span />
        <span />
        <span />
      </summary>
      <nav aria-label="Mobile navigation">{children}</nav>
    </details>
  );
}
