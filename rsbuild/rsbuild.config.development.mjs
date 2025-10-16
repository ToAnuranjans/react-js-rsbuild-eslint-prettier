import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig, mergeRsbuildConfig } from '@rsbuild/core';

import { createCommonConfig } from './rsbuild.config.common.mjs';

const moduleDir = path.dirname(fileURLToPath(import.meta.url));
const mockApiDir = path.resolve(moduleDir, '..', 'mock-api');

const resolveMockFile = (url) => {
  if (!url) {
    return null;
  }

  const [pathName] = url.split('?');
  if (!pathName.startsWith('/api/')) {
    return null;
  }

  const relative = pathName.replace(/^\/api\//, '').replace(/\/+$/, '').trim();
  if (!relative) {
    return null;
  }

  const filePath = path.join(mockApiDir, relative);
  return filePath.endsWith('.json') ? filePath : `${filePath}.json`;
};

const createMockApiHandler = () => (req, res, next) => {
  if (!req || req.method !== 'GET') {
    next();
    return;
  }

  const filePath = resolveMockFile(req.url);
  if (!filePath) {
    next();
    return;
  }

  try {
    const payload = readFileSync(filePath, 'utf8');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.statusCode = 200;
    res.end(payload);
  } catch (error) {
    if (error?.code === 'ENOENT') {
      res.statusCode = 404;
      res.end(
        JSON.stringify({
          error: `Mock response not found for ${req.url}`,
        }),
      );
    } else {
      res.statusCode = 500;
      res.end(
        JSON.stringify({
          error: `Failed to read mock response for ${req.url}`,
        }),
      );
    }
  }
};

export default defineConfig(({ mode }) => {
  const effectiveMode = mode ?? 'development';
  const isDevelopment = effectiveMode === 'development';

  return mergeRsbuildConfig(
    createCommonConfig({ mode: effectiveMode }),
    {
      output: isDevelopment
        ? {
            sourceMap: {
              js: 'cheap-module-source-map',
              css: true,
            },
          }
        : {
            sourceMap: false,
          },
    },
    isDevelopment
      ? {
          dev: {
            setupMiddlewares: [
              (middlewares) => {
                middlewares.unshift(createMockApiHandler());
              },
            ],
          },
        }
      : {},
  );
});
