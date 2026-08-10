"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 text-ink">
      <div className="max-w-md text-center">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="display-lg mt-3">This page did not load.</h1>
        <p className="mt-4 text-sm leading-7 text-muted-ink">
          Try again, or return to the homepage if the problem continues.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-surface transition-transform duration-500 hover:-translate-y-0.5"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors duration-300 hover:bg-surface-2"
          >
            Go home
          </a>
        </div>
      </div>
    </main>
  );
}
