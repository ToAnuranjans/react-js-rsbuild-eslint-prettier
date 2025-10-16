import { NavLink, Route, Routes } from 'react-router-dom';
import About from './screens/About';
import GettingStarted from './screens/GettingStarted';
import Home from './screens/Home';
import NotFound from './screens/NotFound';
import Settings from './screens/Settings';
import { currentUrls } from './config/urls';

const navLinkClassName = ({ isActive }) =>
  [
    'rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150',
    isActive
      ? 'bg-sky-500 text-white shadow shadow-sky-500/40'
      : 'text-slate-200 hover:bg-slate-800/80 hover:text-white',
  ].join(' ');

const appName = import.meta.env.PUBLIC_APP_NAME ?? 'Rsbuild Starter';

const App = () => (
  <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
    <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <NavLink
          to="/"
          className="text-lg font-semibold tracking-tight text-sky-400 hover:text-sky-300"
        >
          {appName}
        </NavLink>

        <nav className="flex gap-2">
          <NavLink to="/" end className={navLinkClassName}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClassName}>
            About
          </NavLink>
          <NavLink to="/getting-started" className={navLinkClassName}>
            Getting Started
          </NavLink>
          <NavLink to="/settings" className={navLinkClassName}>
            Settings
          </NavLink>
        </nav>
      </div>
    </header>

    <main className="flex flex-1 justify-center px-6 py-12">
      <div className="w-full max-w-5xl">
        <Routes>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="getting-started" element={<GettingStarted />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </main>

    <footer className="border-t border-slate-800 bg-slate-900/40 px-6 py-6 text-center text-sm text-slate-400">
      Built with React, Rsbuild, Tailwind CSS, ESLint, Prettier, and Husky.{' '}
      <a
        href={currentUrls.docsUrl}
        target="_blank"
        rel="noreferrer"
        className="text-sky-400 hover:text-sky-300"
      >
        Project docs
      </a>
    </footer>
  </div>
);

export default App;
