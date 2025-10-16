import { Link } from 'react-router-dom';

const NotFound = () => (
  <section className="flex flex-col items-center justify-center gap-6 rounded-2xl border border-slate-800 bg-slate-900/40 p-10 text-center shadow shadow-slate-950/40 backdrop-blur">
    <span className="text-5xl font-bold tracking-tight text-slate-200">
      404
    </span>
    <h2 className="text-2xl font-semibold text-slate-50">Page not found</h2>
    <p className="max-w-md text-sm leading-relaxed text-slate-300">
      The page you are looking for doesn&apos;t exist yet. Use the navigation
      links or head back to the dashboard.
    </p>
    <Link
      to="/"
      className="inline-flex items-center rounded-md bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow shadow-sky-500/40 transition hover:bg-sky-400"
    >
      Return home
    </Link>
  </section>
);

export default NotFound;
