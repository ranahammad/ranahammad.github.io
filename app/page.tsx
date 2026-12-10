/**
 * Temporary setup page. Confirms the build and deployment pipeline works.
 * Replace this with the real portfolio in the next phase.
 */
export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="w-full max-w-xl space-y-4 text-center sm:text-left">
        <p className="font-mono text-sm uppercase tracking-widest text-zinc-500">
          Setup complete
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          ranahammad.me
        </h1>
        <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
          The portfolio foundation (Next.js, TypeScript, Tailwind CSS, static
          export to GitHub Pages) is running. The portfolio itself is coming
          soon.
        </p>
      </div>
    </main>
  );
}
