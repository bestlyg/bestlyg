import { defineConfig } from '@rstest/core';
import config from './rstest.config.mts';

export default defineConfig({
    ...config,
    projects: ['packages/**/rstest.config.mts', '!packages/e2e/**'],
});
