import { loadEnv } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export const createCommonConfig = ({ mode = 'development' } = {}) => {
  const { publicVars } = loadEnv({ mode });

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
  };
};
