/* eslint-disable smarthr-ui/best-practice-for-text-component */
import { act, render } from '@testing-library/react'
import { createRef } from 'react'

import { Text } from './Text'

describe('Text', () => {
  test('ref を転送する', () => {
    const ref = createRef<HTMLSpanElement>()
    render(<Text ref={ref}>テキスト</Text>)

    expect(ref.current?.tagName).toBe('SPAN')
  })

  describe('maxLines', () => {
    test.each([1, { max: 1, tooltip: true }] as const)(
      '%j を指定した場合、親の幅は上限としてのみ使う',
      (maxLines) => {
        const ref = createRef<HTMLSpanElement>()
        render(
          <Text ref={ref} maxLines={maxLines}>
            短い文章
          </Text>,
        )

        expect(ref.current).toHaveClass('shr-max-w-full')
        expect(ref.current).not.toHaveClass('shr-w-full')
      },
    )

    test('number を指定した場合、Tooltip 関連の要素は追加されない', () => {
      const { container } = render(<Text maxLines={3}>テキスト</Text>)

      expect(container.querySelector('.smarthr-ui-Text-overflowTooltipWrapper')).toBeNull()
    })

    test('object 指定で tooltip が未指定の場合、Tooltip 関連の要素は追加されない', () => {
      const { container } = render(<Text maxLines={3}>テキスト</Text>)

      expect(container.querySelector('.smarthr-ui-Text-overflowTooltipWrapper')).toBeNull()
    })

    test('"maxLines.max" が範囲外の場合エラーになる', () => {
      expect(() => render(<Text maxLines={7 as 1 | 2 | 3 | 4 | 5 | 6}>テキスト</Text>)).toThrow(
        '"maxLines" は 1 ~ 6 の範囲で指定してください',
      )
    })

    describe('object指定でtooltipがtrueの場合', () => {
      // HINT: -webkit-line-clamp の高さ比較用 shadow 要素との clientHeight 比較で
      // オーバーフローを判定している。isOverflowingがtrueに切り替わるとTooltipで
      // ラップされる形にJSXのルート要素が変わり、Reactがサブツリーごと再マウントするため、
      // 個別のDOM要素にモックを仕込んでも再マウントで失われる。className基準の
      // prototypeレベルのgetterにすることで再マウント後も一貫した値を返すようにする
      const originalClientHeight = Object.getOwnPropertyDescriptor(
        Element.prototype,
        'clientHeight',
      )!

      afterEach(() => {
        Object.defineProperty(Element.prototype, 'clientHeight', originalClientHeight)
      })

      const mockClientHeight = (visible: number, shadow: number) => {
        Object.defineProperty(Element.prototype, 'clientHeight', {
          configurable: true,
          get(this: Element) {
            return this.classList.contains('smarthr-ui-Text-overflowTooltipShadow')
              ? shadow
              : visible
          },
        })
      }

      test('テキストが省略されている場合、Tooltip で全文を表示する', () => {
        mockClientHeight(24, 72)

        const { container } = render(<Text maxLines={{ max: 3, tooltip: true }}>テキスト</Text>)

        act(() => {
          window.dispatchEvent(new Event('resize'))
        })

        expect(container.querySelector('.smarthr-ui-Tooltip')).not.toBeNull()
      })

      test('テキストが省略されていない場合、Tooltip を表示しない', () => {
        mockClientHeight(72, 72)

        const { container } = render(<Text maxLines={{ max: 3, tooltip: true }}>テキスト</Text>)

        act(() => {
          window.dispatchEvent(new Event('resize'))
        })

        expect(container.querySelector('.smarthr-ui-Tooltip')).toBeNull()
      })

      test('children が変化した場合、MutationObserver により再判定される', async () => {
        mockClientHeight(24, 72)

        const { container, rerender } = render(
          <Text maxLines={{ max: 3, tooltip: true }}>テキスト</Text>,
        )

        expect(container.querySelector('.smarthr-ui-Tooltip')).not.toBeNull()

        mockClientHeight(72, 72)

        await act(async () => {
          rerender(<Text maxLines={{ max: 3, tooltip: true }}>別のテキスト</Text>)
        })

        expect(container.querySelector('.smarthr-ui-Tooltip')).toBeNull()
      })

      test('max が変化した場合、再判定される', () => {
        mockClientHeight(48, 48)

        const { container, rerender } = render(
          <Text maxLines={{ max: 2, tooltip: true }}>テキスト</Text>,
        )

        expect(container.querySelector('.smarthr-ui-Tooltip')).toBeNull()

        mockClientHeight(24, 48)
        rerender(<Text maxLines={{ max: 1, tooltip: true }}>テキスト</Text>)

        expect(container.querySelector('.smarthr-ui-Tooltip')).not.toBeNull()
      })

      test('ref は実際にレンダリングされた要素を指す', () => {
        const ref = createRef<HTMLSpanElement>()
        render(
          <Text ref={ref} maxLines={{ max: 3, tooltip: true }}>
            テキスト
          </Text>,
        )

        expect(ref.current?.tagName).toBe('SPAN')
        expect(ref.current?.textContent).toBe('テキスト')
      })

      // HINT: 2行以上の省略では本文がブロックレベルになるため、wrapper がインラインのままだと
      // 本文の前後で分割されて幅が 0 になり、省略されていない文章でも省略と判定されてしまう
      test.each([2, 3, 4, 5, 6] as const)(
        'max に %i を指定した場合、wrapper をブロックにする',
        (max) => {
          const { container } = render(<Text maxLines={{ max, tooltip: true }}>テキスト</Text>)

          expect(container.querySelector('.smarthr-ui-Text-overflowTooltipWrapper')).toHaveClass(
            'shr-block',
          )
        },
      )

      test('max に 1 を指定した場合、文中に置けるよう wrapper はインラインのままにする', () => {
        const { container } = render(<Text maxLines={{ max: 1, tooltip: true }}>テキスト</Text>)

        expect(container.querySelector('.smarthr-ui-Text-overflowTooltipWrapper')).not.toHaveClass(
          'shr-block',
        )
      })
    })
  })
})
