const Home = () => (
  <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-10 shadow-lg shadow-slate-950/40 backdrop-blur">
    <div className="space-y-4">
      <span className="inline-flex items-center rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-300">
        React + Rsbuild
      </span>
      <h1 className="text-4xl font-semibold tracking-tight text-slate-50 md:text-5xl">
        Modern tooling, zero fuss.
      </h1>
      <p className="max-w-2xl text-base leading-relaxed text-slate-300">
        Start shipping fast with React 19, Rsbuild, Tailwind CSS 4, ESLint 9,
        and Prettier 3 out of the box. Edit your components, save, and see
        instant updates with fast refresh.
      </p>
    </div>
    <dl className="mt-10 grid gap-4 text-sm text-slate-300 md:grid-cols-3">
      <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
        <dt className="font-semibold text-slate-100">Developer tooling</dt>
        <dd className="mt-1 leading-relaxed">
          Type-safe lint rules, opinionated formatting, and automated pre-commit
          checks.
        </dd>
      </div>
      <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
        <dt className="font-semibold text-slate-100">Styling pipeline</dt>
        <dd className="mt-1 leading-relaxed">
          Tailwind CSS and PostCSS configured for you. Compose your UI quickly
          using utility-first classes.
        </dd>
      </div>
      <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
        <dt className="font-semibold text-slate-100">Routing ready</dt>
        <dd className="mt-1 leading-relaxed">
          React Router 7 wired in with example screens so navigation just works
          out of the box.
        </dd>
      </div>
    </dl>
  </section>
);

export default Home;
