// frontend/src/app/page.tsx
import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="bg-white">
      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <link href="/" className="-m-1.5 p-1.5 text-2xl font-bold text-brand-blue-600">
              InfoTracker
            </link>
          </div>
          <div className="flex lg:flex-1 lg:justify-end">
            <Link href="/login" className="text-sm font-semibold leading-6 text-brand-gray-900">
              Log in <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-brand-gray-900 sm:text-6xl">
              Stop Guessing. Start Predicting.
            </h1>
            <p className="mt-6 text-lg leading-8 text-brand-gray-500">
              InfoTracker is the AI-powered platform that turns your supplier data into actionable insights. Prevent stockouts, reduce overstock, and increase your profitability.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#" // This will link to your registration page
                className="rounded-md bg-brand-blue-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Start Your 14-Day Free Trial
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}