const About = () => (
  <section className="grid gap-8 rounded-2xl border border-slate-800 bg-slate-900/40 p-10 shadow-inner shadow-slate-950/50 backdrop-blur md:grid-cols-2">
    <div className="space-y-4">
      <h2 className="text-3xl font-semibold tracking-tight text-slate-50">
        Why this stack?
      </h2>
      <p className="text-base leading-relaxed text-slate-300">
        Rsbuild bundles lightning-fast by default, React 19 introduces improved
        ergonomics, and Tailwind CSS 4 keeps styling consistent and expressive.
        Husky and lint-staged help maintain quality with every commit.
      </p>
      <p className="text-base leading-relaxed text-slate-300">
        Everything is wired to use the latest ESLint flat config with Prettier
        for formatting, so the codebase stays clean and predictable.
      </p>
    </div>
    <aside className="space-y-4 rounded-xl border border-slate-800/80 bg-slate-950/80 p-6">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
        Included
      </h3>
      <ul className="space-y-2 text-sm text-slate-300">
        <li>ESLint 9 flat config + React hooks & refresh rules</li>
        <li>Prettier 3 with consistent formatting defaults</li>
        <li>Husky pre-commit hook running lint-staged</li>
        <li>Tailwind CSS 4 (Oxide) with PostCSS pipeline</li>
        <li>React Router 7 with starter routes</li>
      </ul>
    </aside>
  </section>
);

export default About;
