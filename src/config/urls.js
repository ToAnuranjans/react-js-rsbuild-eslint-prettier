const ENV = import.meta.env.MODE || 'development';

const FALLBACK_URLS = {
  development: {
    apiBaseUrl: 'http://localhost:3000/api',
    docsUrl: 'http://localhost:3000/docs',
  },
  staging: {
    apiBaseUrl: 'https://staging.example.com/api',
    docsUrl: 'https://staging.example.com/docs',
  },
  production: {
    apiBaseUrl: 'https://example.com/api',
    docsUrl: 'https://example.com/docs',
  },
};

const ENVIRONMENT_DEFAULTS = FALLBACK_URLS[ENV] ?? FALLBACK_URLS.development;

export const currentUrls = {
  apiBaseUrl:
    import.meta.env.PUBLIC_API_BASE_URL ?? ENVIRONMENT_DEFAULTS.apiBaseUrl,
  docsUrl:
    import.meta.env.PUBLIC_DOCS_URL ?? ENVIRONMENT_DEFAULTS.docsUrl,
};

export const getUrl = (key) => currentUrls[key];

export default FALLBACK_URLS;
