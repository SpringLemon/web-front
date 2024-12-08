import { defineConfig } from 'umi';

export default defineConfig({
  plugins: ['@umijs/plugins/dist/locale', '@umijs/plugins/dist/antd'],
  routes: [
    { path: '/', component: 'index' },
    { path: '/live-call', component: '@/pages/live-call/index.tsx' },
  ],
  npmClient: 'pnpm',
  antd: {},
  locale: {
    default: 'zh-CN',
    baseSeparator: '-',
  },
});
