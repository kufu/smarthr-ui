import postcss from 'postcss'
import { tv } from 'tailwind-variants'
import tailwindcss from 'tailwindcss'

import '../../configureTwMerge'
import preset from '../../smarthr-ui-preset'
import { colorTokens, defaultColor } from '../createColor'

// HINT: src 配下の文字列は Tailwind CSS の走査対象になる。
// ここで完全なクラス名を書くと配布する CSS に未使用のクラスが含まれてしまうため、接頭辞を分けて組み立てる
const withPrefix = (names: string) =>
  names
    .split(' ')
    .map((name) => `shr-${name}`)
    .join(' ')

const generateCss = async (classNames: string[]) => {
  const { css } = await postcss([
    tailwindcss({
      presets: [preset],
      content: [{ raw: classNames.join(' ') }],
      corePlugins: { preflight: false },
    }),
  ]).process('@tailwind utilities', { from: undefined })

  return css
}

describe('colorTokens', () => {
  it.each([
    { utility: 'bg', tokens: colorTokens.background, prefix: '' },
    { utility: 'text', tokens: colorTokens.text, prefix: 'TEXT_' },
    { utility: 'border', tokens: colorTokens.border, prefix: 'BORDER_' },
    { utility: 'border', tokens: colorTokens.intent, prefix: '' },
  ])(
    'トークン名に対応する $utility クラスが生成されること（省く接頭辞: "$prefix"）',
    async ({ utility, tokens, prefix }) => {
      const classNames = Object.keys(tokens).map(
        (name) => `shr-${utility}-${name.slice(prefix.length)}`,
      )
      const css = await generateCss(classNames)

      classNames.forEach((className) => {
        expect(css).toContain(`.${className} {`)
      })
    },
  )

  it('大文字のクラスと既存の小文字のクラスが区別されること', async () => {
    const css = await generateCss([withPrefix('text-MAIN text-main')])

    // #23221e と #0077c7
    expect(css).toMatch(/-text-MAIN \{[^}]*rgb\(35 34 30/)
    expect(css).toMatch(/-text-main \{[^}]*rgb\(0 119 199/)
  })

  it('OVERLAY が背景色を上書きせず、背景画像として重なること', async () => {
    const css = await generateCss([withPrefix('bg-OVERLAY')])

    expect(css).toMatch(/-bg-OVERLAY \{[^}]*background-image: var\(--shr-overlay-image\)/)
    expect(css).not.toContain('background-color')
  })

  it('defaultColor から同じ値を参照できること', () => {
    expect(defaultColor).toMatchObject({
      ...colorTokens.background,
      ...colorTokens.text,
      ...colorTokens.border,
    })
  })

  it('後から指定したクラスが優先されること', () => {
    const generator = tv({ base: 'shr-border-default shr-bg-column shr-text-sm shr-text-grey' })

    expect(generator({ className: withPrefix('border-EDITABLE bg-GROUP2 text-SUB') })).toBe(
      withPrefix('text-sm border-EDITABLE bg-GROUP2 text-SUB'),
    )
  })
})
