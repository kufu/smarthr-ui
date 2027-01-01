import {
  Controls,
  Description,
  Primary,
  Stories,
  Subtitle,
  Title,
} from '@storybook/addon-docs/blocks'
import { useEffect } from 'react'
import { ReactGAImplementation } from 'react-ga4'
import { INITIAL_VIEWPORTS } from 'storybook/viewport'
import { createA11yParameters } from 'storybook-a11y-config-smarthr'
import resolveConfig from 'tailwindcss/resolveConfig'

// tv() が shr- プレフィックスを認識するために必要。
// パッケージ利用側では package.json の sideEffects 宣言により index.js 経由で自動実行されるが、
// プロジェクト内の Storybook はソース（../src）を直接参照するため sideEffects が適用されず、
// build-storybook（Rolldown）の tree-shaking で除去されてしまう。
// eslint-disable-next-line smarthr/require-barrel-import
import '../src/configureTwMerge'
import './tailwind.css'
// eslint-disable-next-line smarthr/require-barrel-import
import '../../rich-text-editor/src/styles/index.css'
import { EnvironmentProvider, IntlProvider, locales } from '../src'
// eslint-disable-next-line smarthr/require-barrel-import
import presetConfig from '../src/smarthr-ui-preset'

import type { Preview } from '@storybook/react-vite'

const { backgroundColor } = resolveConfig(presetConfig).theme

const isProduction = process.env.STORYBOOK_NODE_ENV === 'production'

// default importだとVite 8（Rolldown）のCJS interopの変更により
// ReactGAImplementationインスタンスではなくモジュール全体が渡ってしまうため、named importを使う
const ReactGA = new ReactGAImplementation()

if (isProduction) {
  ReactGA.initialize('G-65N1S3NF5R')
}

const preview: Preview = {
  parameters: {
    // 描画したHTMLのアクセシビリティの検査(axe)の判定基準。WCAG 2.0・2.1 の A・AA に対応するルールだけを検査する。
    // 共通設定の既定は、違反をエラーとして扱う(test: 'error')。現時点では違反が残っているため、全体を警告にしている(テストは失敗しない)。
    // TODO: test の指定を外して全体をエラーにし、違反が残っているストーリーだけを個別に警告(a11y: { test: 'todo' })にする
    a11y: createA11yParameters({ test: 'todo' }),
    options: {
      storySort: {
        method: 'alphabetical',
        order: ['Components', 'Editor', '*', 'Charts'],
      },
    },
    viewport: {
      options: {
        ...INITIAL_VIEWPORTS,
        vrtMobile: {
          name: 'VRT Mobile',
          styles: {
            // iPhone15 Pro、 iPhone15、 iPhone14 Proのサイズを想定
            width: '393px',
            height: '852px',
          },
        },
        vrtTablet: {
          name: 'VRT Tablet',
          styles: {
            // iPad 第10世代、iPad Air 第4世代〜のサイズを想定
            width: '820px',
            height: '1180px',
          },
        },
      },
    },
    docs: {
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Primary />
          <Controls />
          <Stories includePrimary={false} />
        </>
      ),
      canvas: {
        sourceState: 'shown',
      },
    },
    chromatic: {
      forcedColors: 'none',
    },
    backgrounds: {
      options: {
        white: { name: 'white', value: backgroundColor.white },
        background: { name: 'background', value: backgroundColor.background },
        brand: { name: 'brand', value: backgroundColor.brand },
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'white' },
  },
  globalTypes: {
    locale: {
      description: 'Locale',
      defaultValue: 'ja',
      toolbar: {
        icon: 'globe',
        dynamicTitle: true,
        items: Object.entries(locales).map(([locale, values]) => ({
          value: locale,
          title: values['smarthr-ui/common/language'],
        })),
      },
    },
  },
  decorators: [
    (Story, context) => {
      const locale = context.globals?.locale

      useEffect(() => {
        // やさしい日本語に対応するBCP 47の言語タグは無いため、jaとして扱う
        document.documentElement.lang = locale === 'ja-easy' ? 'ja' : locale
      }, [locale])

      return (
        <IntlProvider locale={locale}>
          <EnvironmentProvider>
            <Story />
          </EnvironmentProvider>
        </IntlProvider>
      )
    },
    (Story, context) => {
      useEffect(() => {
        if (isProduction) {
          ReactGA.send({ hitType: 'pageview', title: context.title })
        }
      }, [context.title])

      return <Story />
    },
  ],
  tags: ['autodocs'],
}

export default preview
