import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 p-8 text-white">
      <div className="max-w-xl rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center">
        <h1 className="text-3xl font-semibold">Mission Control Dashboard</h1>
        <p className="mt-3 text-zinc-300">
          AI-powered customer response center for pricing, files, templates, scheduling, and escalations.
        </p>
        <Link
          href="/admin/dashboard"
          className="mt-6 inline-block rounded-lg bg-green-500 px-4 py-2 font-medium text-black hover:bg-green-400"
        >
          Open Admin Dashboard
        </Link>
      </div>
    </main>
  );
}

