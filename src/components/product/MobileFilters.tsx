"use client";

import { useState } from "react";

type Props = {
  hasActiveFilters: boolean;
  children: React.ReactNode;
};

export function MobileFilters({ hasActiveFilters, children }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between rounded-card bg-cream-deep px-4 py-3 text-sm font-medium"
      >
        <span>
          Filters
          {hasActiveFilters && <span className="ml-2 text-warm-brown">· active</span>}
        </span>
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      {open && <div className="mt-4 rounded-card bg-cream-deep p-5">{children}</div>}
    </div>
  );
}
