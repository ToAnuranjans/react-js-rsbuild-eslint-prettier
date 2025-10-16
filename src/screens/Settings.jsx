import { useEffect, useState } from 'react';

import { getJson } from '../services/apiClient';

const renderLoading = () => (
  <div className="rounded-xl border border-slate-800/60 bg-slate-900/40 p-6 text-sm text-slate-300">
    Loading settings…
  </div>
);

const renderError = (message) => (
  <div className="rounded-xl border border-red-900/50 bg-red-950/40 p-6 text-sm text-red-200">
    {message}
  </div>
);

const renderSettingsDetails = (settings) => {
  const { appName, allowSignup, featureFlags = {} } = settings;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8 shadow-lg shadow-slate-950/30 backdrop-blur">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-50">
            Settings
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            These values are read from the mocked API endpoint at{' '}
            <code className="rounded bg-slate-800 px-1 py-0.5 text-xs text-slate-200">
              /api/settings
            </code>
            .
          </p>
        </header>

        <dl className="grid gap-4 text-sm text-slate-300 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-5">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              App name
            </dt>
            <dd className="mt-2 text-base text-slate-100">{appName}</dd>
          </div>
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-5">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              User signup
            </dt>
            <dd className="mt-2 text-base text-slate-100">
              {allowSignup ? 'Enabled' : 'Disabled'}
            </dd>
          </div>
        </dl>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8 shadow-lg shadow-slate-950/30 backdrop-blur">
        <h2 className="text-lg font-semibold text-slate-100">Feature flags</h2>
        <p className="mt-1 text-sm text-slate-400">
          Toggle values directly in{' '}
          <code className="rounded bg-slate-800 px-1 py-0.5 text-xs text-slate-200">
            mock-api/settings.json
          </code>{' '}
          to iterate quickly without a real backend.
        </p>
        <ul className="mt-6 divide-y divide-slate-800 border border-slate-800/80 bg-slate-900/60">
          {Object.entries(featureFlags).map(([flagName, enabled]) => (
            <li
              key={flagName}
              className="flex items-center justify-between px-5 py-4 text-sm text-slate-200"
            >
              <span className="font-medium text-slate-100">{flagName}</span>
              <span
                className={
                  enabled
                    ? 'rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300'
                    : 'rounded-full bg-slate-800/80 px-3 py-1 text-xs font-semibold text-slate-400'
                }
              >
                {enabled ? 'On' : 'Off'}
              </span>
            </li>
          ))}
          {Object.keys(featureFlags).length === 0 && (
            <li className="px-5 py-4 text-sm text-slate-400">
              No feature flags defined.
            </li>
          )}
        </ul>
      </section>
    </div>
  );
};

const Settings = () => {
  const [settings, setSettings] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadSettings = async () => {
      try {
        const data = await getJson('settings');
        if (isMounted) {
          setSettings(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadSettings();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return renderLoading();
  }

  if (error) {
    return renderError(
      error?.message ?? 'Failed to load settings from the mock endpoint.',
    );
  }

  if (!settings) {
    return renderError('No settings data returned from the API.');
  }

  return renderSettingsDetails(settings);
};

export default Settings;
