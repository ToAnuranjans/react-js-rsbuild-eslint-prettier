import { defineConfig, loadEnv } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

const modeOverrides = {
  development: {
    output: {
      sourceMap: {
        js: 'cheap-module-source-map',
        css: true,
      },
    },
  },
  staging: {
    output: {
      sourceMap: false,
    },
  },
  production: {
    output: {
      sourceMap: false,
    },
  },
};

export default defineConfig(({ mode }) => {
  const { publicVars } = loadEnv({ mode });
  const overrides = modeOverrides[mode] ?? {};

  return {
    plugins: [pluginReact()],
    module: {
      rules: [
        {
          test: /\.css$/,
          use: ['postcss-loader'],
          type: 'css',
        },
        // ...
      ],
    },
    source: {
      define: {
        ...publicVars,
      },
    },
    ...overrides,
  };
});
