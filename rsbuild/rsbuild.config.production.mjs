import { defineConfig, mergeRsbuildConfig } from '@rsbuild/core';

import { createCommonConfig } from './rsbuild.config.common.mjs';

export default defineConfig(({ mode }) => {
  const effectiveMode = mode ?? 'production';

  return mergeRsbuildConfig(
    createCommonConfig({ mode: effectiveMode }),
    {
      output: {
        sourceMap: false,
      },
    },
  );
});
