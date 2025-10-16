const GettingStarted = () => (
  <section className="rounded-2xl border border-slate-800 bg-slate-900/30 p-10 shadow-lg shadow-slate-950/30 backdrop-blur">
    <h2 className="text-3xl font-semibold tracking-tight text-slate-50">
      Getting started
    </h2>
    <ol className="mt-6 space-y-4 text-base text-slate-300">
      <li>
        <span className="font-semibold text-slate-100">
          Install dependencies
        </span>
        <pre className="mt-2 rounded-md border border-slate-800 bg-slate-950/80 p-3 text-sm text-slate-200">
          <code>npm install</code>
        </pre>
      </li>
      <li>
        <span className="font-semibold text-slate-100">Prepare git hooks</span>
        <pre className="mt-2 rounded-md border border-slate-800 bg-slate-950/80 p-3 text-sm text-slate-200">
          <code>npm run prepare</code>
        </pre>
      </li>
      <li>
        <span className="font-semibold text-slate-100">Start developing</span>
        <pre className="mt-2 rounded-md border border-slate-800 bg-slate-950/80 p-3 text-sm text-slate-200">
          <code>npm run dev</code>
        </pre>
      </li>
    </ol>
    <p className="mt-6 text-sm text-slate-400">
      Pre-commit hooks lint and format staged files automatically so your main
      branch stays tidy.
    </p>
  </section>
);

export default GettingStarted;
