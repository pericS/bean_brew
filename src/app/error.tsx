"use client";

import { useEffect } from "react";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-warm-brown">
        Something spilled
      </p>
      <h1 className="mt-4 font-display text-4xl text-espresso sm:text-5xl">
        We hit an unexpected error.
      </h1>
      <p className="mt-4 text-espresso-soft">
        Give it another try — and if it keeps happening, we&apos;ll be in touch.
      </p>
      <button
        onClick={() => unstable_retry()}
        className="mt-8 inline-flex rounded-full bg-warm-brown px-6 py-3 text-sm font-medium text-cream transition hover:bg-warm-brown-deep"
      >
        Try again
      </button>
    </section>
  );
}
