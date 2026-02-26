export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 p-4">
      <div className="w-full max-w-sm rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-white">
        <h1 className="text-xl font-semibold">Login</h1>
        <p className="mt-2 text-sm text-zinc-400">Supabase auth ready. Demo mode enabled.</p>
        <button className="mt-4 w-full rounded-lg bg-green-500 px-4 py-2 font-medium text-black">Continue (Demo)</button>
      </div>
    </main>
  );
}

