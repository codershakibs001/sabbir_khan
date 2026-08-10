import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 text-ink">
      <div className="max-w-md text-center">
        <p className="eyebrow">404</p>
        <h1 className="display-lg mt-3">Page not found.</h1>
        <p className="mt-4 text-sm leading-7 text-muted-ink">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-surface transition-transform duration-500 hover:-translate-y-0.5"
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
