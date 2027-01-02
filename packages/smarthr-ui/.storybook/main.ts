import { join } from 'path'

import autoprefixer from 'autoprefixer'
import tailwindcss from 'tailwindcss'

import type { StorybookConfig } from '@storybook/react-vite'

export default {
  stories: [
    '../src/**/*.stories.tsx',
    '../../charts/src/**/*.stories.tsx',
    '../../rich-text-editor/src/**/*.stories.tsx',
  ],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs', 'storybook-addon-pseudo-states'],
  // HINT: サイドバーの並び順。Storybook 11 以降は、preview の parameters.options.storySort ではなく、ここで指定する
  storySorts: [{ method: 'alphabetical', order: ['Components', 'Editor', '*', 'Charts'] }],
  refs: {
    'smarthr-patterns': {
      title: 'SmartHR Patterns',
      url: 'https://main--62f0ae48c21b0728fd1a5c85.chromatic.com',
    },
  },
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  staticDirs: ['../public'],
  typescript: {
    reactDocgen: 'react-docgen-typescript',
  },
  viteFinal: async (config) => ({
    ...config,
    resolve: {
      ...config.resolve,
      alias: {
        // 型のうえでは alias は配列のこともあり、配列をオブジェクトに展開すると、添字がキーになって壊れる。
        // Storybook 11.1.0 では、ここに渡される config に resolve.alias が無い(undefined)ことを、build・dev の両方で確認している。
        // 既存の alias を引き継ぐ書き方として残している。配列が渡されるようになった場合は、vite の mergeConfig などで合成する形に直す
        // oxlint-disable-next-line typescript/no-misused-spread -- 上記のとおり、現状は配列が渡されないため
        ...config.resolve?.alias,
        '@': join(import.meta.dirname, '../src'),
        'smarthr-ui': join(import.meta.dirname, '../src/index.ts'),
        // rich-text-editorのpackage.jsonのimportsはlibの成果物を指すため、srcを直接読むStorybookでは解決できない
        '#html': join(import.meta.dirname, '../../rich-text-editor/src/adapters/html.browser.ts'),
      },
    },
    define: {
      ...config.define,
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
      'process.env.STORYBOOK_NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
    },
    css: {
      postcss: {
        plugins: [tailwindcss(), autoprefixer],
      },
    },
  }),
} satisfies StorybookConfig
