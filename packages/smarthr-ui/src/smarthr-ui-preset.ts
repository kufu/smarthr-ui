import { darken } from 'polished'
import plugin from 'tailwindcss/plugin'

import {
  aiGradationColors,
  colorTokens,
  createSpacingByChar,
  defaultColor,
  defaultFontSize,
  defaultHtmlFontSize,
  defaultShadow,
  defaultWidth,
  defaultZIndex,
  primitiveTokens as spacingSizes,
} from './themes'

import type { Config } from 'tailwindcss'

const spacingByChar = createSpacingByChar(defaultHtmlFontSize / 2)
type Spacing = {
  [key in (typeof spacingSizes)[number]]: string
}
const darkenColor = (color: string, amount: number = 0.05) => darken(amount, color)

// HINT: utility 名とトークン名の頭が重なる場合は、重ねずに短くする（TEXT_MAIN は text-TEXT_MAIN ではなく text-MAIN）
const omitTokenPrefix = (tokens: Record<string, string>, prefix: string) =>
  Object.fromEntries(
    Object.entries(tokens).map(([name, value]) => [
      name.replace(new RegExp(`^${prefix}_`), ''),
      value,
    ]),
  )

// この preset を各プロダクトでも読み込んでもらう想定
export default {
  content: [],
  theme: {
    backgroundColor: ({ theme }) => ({
      ...colorTokens.background,
      black: defaultColor.GREY_100,
      white: defaultColor.WHITE,
      'white-darken': theme('colors.white-darken'),
      background: defaultColor.BACKGROUND,
      border: theme('colors.grey.20'),
      brand: theme('colors.brand'),
      column: defaultColor.COLUMN,
      'column-darken': darkenColor(defaultColor.COLUMN),
      'base-grey': defaultColor.BASE_GREY,
      'over-background': defaultColor.OVER_BACKGROUND,
      head: defaultColor.HEAD,
      'head-darken': darkenColor(defaultColor.HEAD),
      'action-background': defaultColor.ACTION_BACKGROUND,
      main: defaultColor.MAIN,
      'main-darken': theme('colors.main-darken'),
      danger: defaultColor.DANGER,
      'danger-darken': theme('colors.danger-darken'),
      'warning-yellow': defaultColor.WARNING_YELLOW,
      'warning-yellow-darken': theme('colors.warning-yellow-darken'),
      overlay: defaultColor.OVERLAY,
      scrim: defaultColor.SCRIM,
      green: theme('colors.green'),
      grey: {
        9: theme('colors.grey.9'),
        '9-darken': darkenColor(theme('colors.grey.9')),
      },
      inherit: 'inherit',
      transparent: 'transparent',
    }),
    borderRadius: {
      none: '0',
      s: '4px',
      m: '6px',
      l: '8px',
      em: '1em',
      full: '9999px',
    },
    boxShadow: {
      'layer-0': defaultShadow.LAYER0,
      'layer-1': defaultShadow.LAYER1,
      'layer-2': defaultShadow.LAYER2,
      'layer-3': defaultShadow.LAYER3,
      'layer-4': defaultShadow.LAYER4,
      outline: defaultShadow.OUTLINE,
      underline: defaultShadow.UNDERLINE,
      'input-hover': defaultShadow.INPUT_HOVER,
      none: 'none',
    },
    colors: {
      black: defaultColor.GREY_100,
      white: defaultColor.WHITE,
      'white-darken': darkenColor(defaultColor.WHITE),
      main: defaultColor.MAIN,
      'main-darken': darkenColor(defaultColor.MAIN),
      link: defaultColor.TEXT_LINK,
      brand: defaultColor.BRAND,
      outline: defaultColor.OUTLINE,
      danger: defaultColor.DANGER,
      'danger-darken': darkenColor(defaultColor.DANGER),
      'warning-yellow': defaultColor.WARNING_YELLOW,
      'warning-yellow-darken': darkenColor(defaultColor.WARNING_YELLOW),
      // 色トークン周りの整理が必要（GREEN_100 と ORANGE_100 は primitive にしかない。）
      green: '#0f7f85',
      orange: '#f56121',
      grey: {
        DEFAULT: defaultColor.GREY_65,
        5: defaultColor.GREY_5,
        6: defaultColor.GREY_6,
        7: defaultColor.GREY_7,
        9: defaultColor.GREY_9,
        20: defaultColor.GREY_20,
        30: defaultColor.GREY_30,
        65: defaultColor.GREY_65,
        100: defaultColor.GREY_100,
      },
      transparency: {
        15: defaultColor.TRANSPARENCY_15,
        30: defaultColor.TRANSPARENCY_30,
        50: defaultColor.TRANSPARENCY_50,
      },
      inherit: 'inherit',
      transparent: 'transparent',
      current: 'currentColor',
    },
    fontFamily: {
      inherit: 'inherit',
    },
    fontSize: {
      '2xs': defaultFontSize.XXS,
      xs: defaultFontSize.XS,
      sm: defaultFontSize.S,
      base: defaultFontSize.M,
      lg: defaultFontSize.L,
      xl: defaultFontSize.XL,
      '2xl': defaultFontSize.XXL,
      inherit: 'inherit',
    },
    lineHeight: {
      none: '1',
      tight: '1.25',
      normal: '1.5',
      loose: '1.75',
    },
    maxWidth: {
      ...defaultWidth,
      none: 'none',
      full: '100%',
      min: 'min-content',
      max: 'max-content',
      fit: 'fit-content',
    },
    outlineColor: {
      DEFAULT: defaultColor.OUTLINE,
    },
    spacing: {
      ...(spacingSizes
        .map((size) => ({
          [size]: spacingByChar(size),
        }))
        .reduce((a, c) => Object.assign(a, c), {}) as Spacing),
      px: '1px',
      em: '1em',
    },
    stroke: {
      black: defaultColor.GREY_100,
    },
    textColor: ({ theme }) => ({
      ...omitTokenPrefix(colorTokens.text, 'TEXT'),
      main: theme('colors.main'),
      black: theme('colors.black'),
      white: theme('colors.white'),
      'white-darken': theme('colors.white-darken'),
      disabled: theme('colors.grey.30'),
      link: theme('colors.link'),
      // ACTION_BACKGROUND とコントラスト比 4.5 を達成するために調整
      'link-darken': darkenColor(theme('colors.link'), 0.062),
      grey: theme('colors.grey.65'),
      danger: theme('colors.danger'),
      green: theme('colors.green'),
      'color-inherit': 'inherit',
      transparent: 'transparent',
    }),
    zIndex: {
      auto: 'auto',
      0: '0',
      1: '1',
      'fixed-menu': `${defaultZIndex.FIXED_MENU}`,
      'overlap-base': `${defaultZIndex.OVERLAP_BASE}`,
      overlap: `${defaultZIndex.OVERLAP}`,
    },
    extend: {
      aria: {
        'current-page': 'current="page"',
      },
      width: {
        ...defaultWidth,
      },
      flexBasis: {
        ...defaultWidth,
      },
      minHeight: ({ theme }) => ({
        ...theme('spacing'),
      }),
      borderWidth: {
        6: '6px',
      },
      borderColor: ({ theme }) => ({
        ...omitTokenPrefix(colorTokens.border, 'BORDER'),
        // 選択中やエラーなど、状態を示す枠線
        ...colorTokens.intent,
        default: theme('colors.grey.20'),
        disabled: theme('colors.grey.20 / 50%'),
        darken: darkenColor(theme('colors.grey.20')),
        'high-contrast': theme('colors.grey.100'),
        link: theme('colors.link'),
        orange: theme('colors.orange'),
        green: theme('colors.green'),
      }),
      strokeWidth: {
        '0.5': '0.5',
      },
      keyframes: ({ theme }) => ({
        'loader-fade-in': {
          '0%': {
            opacity: '0',
          },
          to: {
            opacity: '1',
          },
        },
        'loader-line-full-unfill-rotate': {
          '12.5%': {
            transform: 'rotate(135deg)',
          },
          '25%': {
            transform: 'rotate(270deg)',
          },
          '37.5%': {
            transform: 'rotate(405deg)',
          },
          '50%': {
            transform: 'rotate(540deg)',
          },
          '62.5%': {
            transform: 'rotate(675deg)',
          },
          '75%': {
            transform: 'rotate(810deg)',
          },
          '87.5%': {
            transform: 'rotate(945deg)',
          },
          to: {
            transform: 'rotate(1080deg)',
          },
        },
        'loader-line1-fade-in-out': {
          '0%': {
            opacity: '1',
          },
          '25%': {
            opacity: '1',
          },
          '26%': {
            opacity: '0',
          },
          '89%': {
            opacity: '0',
          },
          '90%': {
            opacity: '1',
          },
          to: {
            opacity: '1',
          },
        },
        'loader-line2-fade-in-out': {
          '0%': {
            opacity: '0',
          },
          '15%': {
            opacity: '0',
          },
          '25%': {
            opacity: '1',
          },
          '50%': {
            opacity: '1',
          },
          '51%': {
            opacity: '0',
          },
        },
        'loader-line3-fade-in-out': {
          '0%': {
            opacity: '0',
          },
          '40%': {
            opacity: '0',
          },
          '50%': {
            opacity: '1',
          },
          '75%': {
            opacity: '1',
          },
          '76%': {
            opacity: '0',
          },
        },
        'loader-line4-fade-in-out': {
          '0%': {
            opacity: '0',
          },
          '65%': {
            opacity: '0',
          },
          '75%': {
            opacity: '1',
          },
          '90%': {
            opacity: '1',
          },
          to: {
            opacity: '0',
          },
        },
        'loader-left-spin': {
          '0%, 100%': { transform: 'rotate(130deg)' },
          '50%': { transform: 'rotate(-5deg)' },
        },
        'loader-right-spin': {
          '0%, 100%': { transform: 'rotate(-130deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
        'notification-bar-slide-in': {
          from: {
            opacity: '0',
            /* 1行の場合の高さ分だけスライドさせる */
            transform: `translateY(calc(-1 * calc(${theme('fontSize.base')} * ${theme('lineHeight.tight')} + ${theme('spacing')[1.5]})))`,
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      }),
    },
  },
  corePlugins: {
    preflight: false,
    boxShadowColor: false,
    caretColor: false,
    divideColor: false,
    placeholderColor: false,
    ringColor: false,
    ringOffsetColor: false,
    textDecorationColor: false,
  },
  plugins: [
    plugin(({ matchUtilities, addComponents, addUtilities, addBase, addVariant, theme }) => {
      matchUtilities(
        {
          'border-t': (value) => ({ 'border-top-style': value }),
          'border-l': (value) => ({ 'border-left-style': value }),
          'border-s': (value) => ({ 'border-inline-start-style': value }),
        },
        { values: { solid: 'solid', dashed: 'dashed', dotted: 'dotted' } },
      )

      /**
       * 背景色を上書きせず、その上に半透明の黒を重ねて暗くする（例: 'bg-ACCENT hover:bg-OVERLAY'）
       * 重ねる色は、文字色(currentColor)の明度から決まる。
       * - 白文字(= 濃い背景): 10%。濃い背景では、5%だと変化がわかりにくいため
       * - それ以外: 5%。これ以上濃くすると、PLAIN に重ねた際に TEXT_ACCENT とのコントラスト比 4.5 を下回るため
       */
      const overlayImage = (color: string) => `linear-gradient(${color}, ${color})`

      addUtilities({
        /**
         * hover:bg-transparent のように背景を透明で上書きしている場合は、OVERLAY も無効にする。
         * 変数を介すことで、CSS の優先度どおりに後から上書きした側が効く（'[&&]:hover:' や親要素からの指定でも同様）
         * 同じ条件で両方指定された場合に OVERLAY が優先されるよう、bg-OVERLAY より先に定義している
         */
        '.bg-transparent': {
          '--shr-overlay-image': 'none',
        },
      })
      addUtilities({
        '.bg-OVERLAY': {
          // currentColor を使った相対カラー構文に対応していないブラウザ向け
          '--shr-overlay-image': overlayImage('rgb(0 0 0 / 0.05)'),
          backgroundImage: 'var(--shr-overlay-image)',
          // カスタムプロパティは未対応の値でも有効とみなされ、フォールバックが効かないため @supports で分岐する
          '@supports (color: oklch(from currentColor 0 0 0 / clamp(0.05, l * 0.5 - 0.4, 0.1)))': {
            '--shr-overlay-image': overlayImage(
              'oklch(from currentColor 0 0 0 / clamp(0.05, l * 0.5 - 0.4, 0.1))',
            ),
          },
        },
      })

      addComponents({
        /**
         * box-shadow や ring を使った仕組みでは Firefox で欠陥があるため、独自定義している
         * via https://github.com/tailwindlabs/tailwindcss/issues/10226
         */
        ':where(.focus-indicator)': {
          isolation: 'isolate',
          /**
           * outline は border の外側の端から、inset の box-shadow は border の内側の端から描画される。
           * そのため border がある場合は、border の幅だけ box-shadow を細くして白い部分の太さを揃える。
           * border の幅は --shr-focus-indicator-border-width で受け取る（border-shorthand が設定し、border-none が 0 に戻す）。
           * CSS 変数にしているのは、[&&]:border-none のような variant 付きの指定にも追従させるため
           * （セレクタで .border-none を除外する方法では、variant 付きのクラス名に一致しない）
           */
          boxShadow: `inset 0 0 0 calc(4px - var(--shr-focus-indicator-border-width, 0px)) ${theme('colors.white')}`,
          outline: `2px solid ${theme('colors.outline')}`,
          outlineOffset: '-2px',

          /**
           * HINT: 値は上の box-shadow と同じだが、詳細度を上げるために定義している。
           * :where() の中だけだと詳細度が 0 になり、border を持つ要素が shadow-none などの
           * box-shadow 系 utility を併用している場合（例: RadioButtonPanel）に box-shadow が負けて白い縁が消えてしまう
           */
          '&.border-shorthand:not(.border-none)': {
            boxShadow: `inset 0 0 0 calc(4px - var(--shr-focus-indicator-border-width, 0px)) ${theme('colors.white')}`,
          },
        },
        ':where(.focus-indicator--outer)': {
          isolation: 'isolate',
          boxShadow: `0 0 0 2px ${theme('colors.white')}`,
          outline: `2px solid ${theme('colors.outline')}`,
          outlineOffset: '2px',
        },
        '.focus-indicator-none': {
          boxShadow: 'none',
          outline: 'none',
        },
        '.border-shorthand': {
          '--shr-focus-indicator-border-width': theme('borderWidth.DEFAULT'),
          borderWidth: theme('borderWidth.DEFAULT'),
          borderStyle: 'solid',
          borderColor: theme('borderColor.default'),
        },
        '.border-t-shorthand': {
          borderWidth: '0',
          borderTopWidth: theme('borderWidth.DEFAULT'),
          borderTopStyle: 'solid',
          borderTopColor: theme('borderColor.default'),
        },
        '.border-r-shorthand': {
          borderWidth: '0',
          borderRightWidth: theme('borderWidth.DEFAULT'),
          borderRightStyle: 'solid',
          borderRightColor: theme('borderColor.default'),
        },
        '.border-b-shorthand': {
          borderWidth: '0',
          borderBottomWidth: theme('borderWidth.DEFAULT'),
          borderBottomStyle: 'solid',
          borderBottomColor: theme('borderColor.default'),
        },
        '.border-l-shorthand': {
          borderWidth: '0',
          borderLeftWidth: theme('borderWidth.DEFAULT'),
          borderLeftStyle: 'solid',
          borderLeftColor: theme('borderColor.default'),
        },
        '.bg-ai-gradation': {
          backgroundImage: `linear-gradient(135deg, ${aiGradationColors.start} 10%, ${aiGradationColors.mid} 66%, ${aiGradationColors.end} 100%)`,
        },
        /**
         * border-image は border-radius と共存できないため、
         * 疑似要素 + mask-composite によるくり抜きでグラデーション枠を表現する
         */
        '.border-ai-gradation': {
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: '0',
            borderRadius: 'inherit',
            padding: theme('borderWidth.DEFAULT'),
            backgroundImage: `linear-gradient(135deg, ${aiGradationColors.start} 10%, ${aiGradationColors.mid} 66%, ${aiGradationColors.end} 100%)`,
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            pointerEvents: 'none',
          },
        },
      })
      // HINT: 強制カラーモードではbackgroundImageのグラデーションが除去され枠線が消えるため、
      // 疑似要素を無効化しシステムカラーの単色枠線に差し替える。
      // tailwindcssのprefix機能が、@media内に複数セレクタを含むaddComponentsの呼び出しを
      // 重複出力してしまう既知の問題を回避するため、addComponentsの呼び出しとセレクタを分けている
      addComponents({
        '@media (forced-colors: active)': {
          '.border-ai-gradation': {
            border: `${theme('borderWidth.DEFAULT')} solid CanvasText`,
          },
        },
      })
      addComponents({
        '@media (forced-colors: active)': {
          '.border-ai-gradation::before': {
            display: 'none',
          },
        },
      })
      // HINT: tailwindcss 標準の border-none を拡張し、focus-indicator に border が無いことを伝える。
      // 同名の utility として追加することで、[&&]:border-none などの variant 付きでも同じ宣言が出力される
      addUtilities({
        '.border-none': {
          '--shr-focus-indicator-border-width': '0px',
        },
      })
      addBase({
        // HINT: border を持つ要素の値が、border を持たない子孫の focus-indicator に継承されないよう初期化する
        '*, ::before, ::after': {
          '--shr-focus-indicator-border-width': '0px',
        },
        body: {
          overflowWrap: 'break-word',
          fontFamily: 'system-ui, sans-serif',
          lineHeight: theme('lineHeight.normal'),
          color: theme('colors.black'),
          // Windows 環境で Yu Gothic が不用意に記号を詰めてしまうのを避ける
          textSpacingTrim: 'space-all',
        },
        'p, dl': {
          marginBlock: 'unset',
        },
        'menu, ul, ol': {
          marginBlock: 'unset',
          paddingInlineStart: 'unset',
        },
        dd: {
          marginInlineStart: 'unset',
        },
        'button, input, textarea, select': {
          fontFamily: 'inherit',
        },
        input: {
          paddingInline: 'unset',
        },
        'input[type=search]': {
          appearance: 'none',
          boxSizing: 'unset',
        },
        textarea: {
          marginInline: 'unset',
        },
        button: {
          // Safari の UA スタイルで margin が設定されているため
          margin: 'unset',
        },
        a: {
          color: 'inherit',
        },
      })
      addVariant('forced-colors', '@media (forced-colors: active)')
    }),
  ],
  prefix: 'shr-',
  tailwindFunctions: ['tv'],
} satisfies Config
