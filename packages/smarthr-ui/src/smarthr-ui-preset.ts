import { darken, rgba } from 'polished'
import plugin from 'tailwindcss/plugin'

import {
  aiGradationColors,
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

const COLOR_VALUES = {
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
  grey: defaultColor.GREY_65,
  'grey-5': defaultColor.GREY_5,
  'grey-6': defaultColor.GREY_6,
  'grey-7': defaultColor.GREY_7,
  'grey-9': defaultColor.GREY_9,
  'grey-20': defaultColor.GREY_20,
  'grey-30': defaultColor.GREY_30,
  'grey-65': defaultColor.GREY_65,
  'grey-100': defaultColor.GREY_100,
  'transparency-15': defaultColor.TRANSPARENCY_15,
  'transparency-30': defaultColor.TRANSPARENCY_30,
  'transparency-50': defaultColor.TRANSPARENCY_50,
}
type ColorName = keyof typeof COLOR_VALUES

const BACKGROUND_COLOR_VALUES = {
  black: defaultColor.GREY_100,
  white: defaultColor.WHITE,
  'white-darken': darkenColor(defaultColor.WHITE),
  background: defaultColor.BACKGROUND,
  border: defaultColor.GREY_20,
  column: defaultColor.COLUMN,
  'column-darken': darkenColor(defaultColor.COLUMN),
  'base-grey': defaultColor.BASE_GREY,
  'over-background': defaultColor.OVER_BACKGROUND,
  head: defaultColor.HEAD,
  'head-darken': darkenColor(defaultColor.HEAD),
  'action-background': defaultColor.ACTION_BACKGROUND,
  main: defaultColor.MAIN,
  'main-darken': darkenColor(defaultColor.MAIN),
  danger: defaultColor.DANGER,
  'danger-darken': darkenColor(defaultColor.DANGER),
  'warning-yellow': defaultColor.WARNING_YELLOW,
  'warning-yellow-darken': darkenColor(defaultColor.WARNING_YELLOW),
  overlay: defaultColor.OVERLAY,
  scrim: defaultColor.SCRIM,
  'grey-9-darken': darkenColor(defaultColor.GREY_9),
}

const TEXT_COLOR_VALUES = {
  disabled: defaultColor.GREY_30,
  // ACTION_BACKGROUND とコントラスト比 4.5 を達成するために調整
  'link-darken': darkenColor(defaultColor.TEXT_LINK, 0.062),
  grey: defaultColor.GREY_65,
}

const BORDER_COLOR_VALUES = {
  default: defaultColor.GREY_20,
  disabled: rgba(defaultColor.GREY_20, 0.5),
  darken: darkenColor(defaultColor.GREY_20),
  'high-contrast': defaultColor.GREY_100,
}

const toPercentage = (opacity: string | number) => {
  const value = String(opacity)
  const ratio = Number(value)

  if (!Number.isNaN(ratio)) {
    return `${Math.round(ratio * 10000) / 100}%`
  }

  // Tailwind の透明度のコアプラグインは、0〜1 の値を var(--tw-*-opacity) で渡す
  return value.startsWith('var(--tw-') ? `calc(${value} * 100%)` : value
}

// Tailwind v3 の型は色に関数を許さないが、実行時は透明度を受け取る関数として解釈する
const toColor = (variable: string) =>
  (({ opacityValue }: { opacityValue?: string | number } = {}) =>
    opacityValue === undefined || Number(opacityValue) === 1
      ? `var(${variable})`
      : `color-mix(in srgb, var(${variable}) ${toPercentage(opacityValue)}, transparent)`) as unknown as string

const color = (name: ColorName) => toColor(`--shr-color-${name}`)
const backgroundColor = (name: keyof typeof BACKGROUND_COLOR_VALUES) =>
  toColor(`--shr-background-color-${name}`)
const textColor = (name: keyof typeof TEXT_COLOR_VALUES) => toColor(`--shr-text-color-${name}`)
const borderColor = (name: keyof typeof BORDER_COLOR_VALUES) =>
  toColor(`--shr-border-color-${name}`)

const toVariables = (namespace: string, values: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(values).map(([name, value]) => [`--shr-${namespace}-${name}`, value]),
  )

const COLOR_VARIABLES = {
  ...toVariables('color', COLOR_VALUES),
  ...toVariables('background-color', BACKGROUND_COLOR_VALUES),
  ...toVariables('text-color', TEXT_COLOR_VALUES),
  ...toVariables('border-color', BORDER_COLOR_VALUES),
}

// この preset を各プロダクトでも読み込んでもらう想定
export default {
  content: [],
  theme: {
    backgroundColor: {
      black: backgroundColor('black'),
      white: backgroundColor('white'),
      'white-darken': backgroundColor('white-darken'),
      background: backgroundColor('background'),
      border: backgroundColor('border'),
      brand: color('brand'),
      column: backgroundColor('column'),
      'column-darken': backgroundColor('column-darken'),
      'base-grey': backgroundColor('base-grey'),
      'over-background': backgroundColor('over-background'),
      head: backgroundColor('head'),
      'head-darken': backgroundColor('head-darken'),
      'action-background': backgroundColor('action-background'),
      main: backgroundColor('main'),
      'main-darken': backgroundColor('main-darken'),
      danger: backgroundColor('danger'),
      'danger-darken': backgroundColor('danger-darken'),
      'warning-yellow': backgroundColor('warning-yellow'),
      'warning-yellow-darken': backgroundColor('warning-yellow-darken'),
      overlay: backgroundColor('overlay'),
      scrim: backgroundColor('scrim'),
      green: color('green'),
      grey: {
        9: color('grey-9'),
        '9-darken': backgroundColor('grey-9-darken'),
      },
      inherit: 'inherit',
      transparent: 'transparent',
    },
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
      black: color('black'),
      white: color('white'),
      'white-darken': color('white-darken'),
      main: color('main'),
      'main-darken': color('main-darken'),
      link: color('link'),
      brand: color('brand'),
      outline: color('outline'),
      danger: color('danger'),
      'danger-darken': color('danger-darken'),
      'warning-yellow': color('warning-yellow'),
      'warning-yellow-darken': color('warning-yellow-darken'),
      green: color('green'),
      orange: color('orange'),
      grey: {
        DEFAULT: color('grey'),
        5: color('grey-5'),
        6: color('grey-6'),
        7: color('grey-7'),
        9: color('grey-9'),
        20: color('grey-20'),
        30: color('grey-30'),
        65: color('grey-65'),
        100: color('grey-100'),
      },
      transparency: {
        15: color('transparency-15'),
        30: color('transparency-30'),
        50: color('transparency-50'),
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
      DEFAULT: color('outline'),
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
      black: color('black'),
    },
    textColor: {
      main: color('main'),
      black: color('black'),
      white: color('white'),
      'white-darken': color('white-darken'),
      disabled: textColor('disabled'),
      link: color('link'),
      'link-darken': textColor('link-darken'),
      grey: textColor('grey'),
      danger: color('danger'),
      green: color('green'),
      'color-inherit': 'inherit',
      transparent: 'transparent',
    },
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
      borderColor: {
        default: borderColor('default'),
        disabled: borderColor('disabled'),
        darken: borderColor('darken'),
        'high-contrast': borderColor('high-contrast'),
        link: color('link'),
        orange: color('orange'),
        green: color('green'),
      },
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
    backgroundOpacity: false,
    borderOpacity: false,
    textOpacity: false,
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
        ':where(:root, :host)': COLOR_VARIABLES,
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
