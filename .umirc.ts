import { join } from 'path';
import { defineConfig } from 'umi';

export default defineConfig({
  plugins: [
    '@umijs/plugins/dist/locale',
    '@umijs/plugins/dist/antd',
    '@umijs/plugins/dist/request',
    '@umijs/max-plugin-openapi',
  ],
  routes: [
    { path: '/', component: 'index' },
    { path: '/live-call', component: '@/pages/live-call/index.tsx' },
  ],
  npmClient: 'pnpm',
  antd: {},
  request: {},
  locale: {
    default: 'zh-CN',
    baseSeparator: '-',
  },
  openAPI: [
    {
      requestLibPath: "import { request } from 'umi'",
      schemaPath: join(__dirname, 'openapi.json'),
      mock: false,
    },
  ],
  proxy: {
    '/api': {
      target: 'http://47.109.59.133:8080',
      changeOrigin: true,
    },
  },
});
