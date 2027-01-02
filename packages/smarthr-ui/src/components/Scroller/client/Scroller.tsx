'use client'

import { type ElementType, type ReactElement, useCallback, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { useMergeRefs } from '../../../hooks/client/useMergeRefs'
import { SectioningFragment, isSectioningContent } from '../../SectioningContent'

import type { ExtendElementPropsWithRef } from '../../../types'

type Props<T extends ElementType> = ExtendElementPropsWithRef<
  T,
  {
    direction?: 'horizontal' | 'vertical' | 'both'
    styleType?: 'auto' | 'scroll'
  },
  { as: T; omit: 'tabIndex' }
>

const classNameGenerator = tv({
  base: 'smarthr-ui-Scroller',
  variants: {
    direction: {
      horizontal: '',
      vertical: '',
      both: '',
    } satisfies Record<'horizontal' | 'vertical' | 'both', string>,
    styleType: {
      auto: '',
      scroll: '',
    } satisfies Record<'auto' | 'scroll', string>,
  },
  /* eslint-disable smarthr-ui/a11y-scroller-has-tabindex -- Scroller自身がResizeObserverでスクロール可能かどうかを判定し、必要な場合のみtabIndex={0}をJSで動的に設定するため(callbackRef参照)、静的解析では検知できない */
  compoundVariants: [
    {
      direction: 'vertical',
      styleType: 'auto',
      className: 'shr-overflow-y-auto shr-overflow-x-hidden',
    },
    {
      direction: 'horizontal',
      styleType: 'auto',
      className: 'shr-overflow-x-auto shr-overflow-y-hidden',
    },
    {
      direction: 'both',
      styleType: 'auto',
      className: 'shr-overflow-auto',
    },
    {
      direction: 'vertical',
      styleType: 'scroll',
      className: 'shr-overflow-x-hidden shr-overflow-y-scroll',
    },
    {
      direction: 'horizontal',
      styleType: 'scroll',
      className: 'shr-overflow-y-hidden shr-overflow-x-scroll',
    },
    {
      direction: 'both',
      styleType: 'scroll',
      className: 'shr-overflow-scroll',
    },
  ],
  /* eslint-enable smarthr-ui/a11y-scroller-has-tabindex */
})

// HINT: asを省略するとdivが描画されるため、divのシグネチャとasが必須のジェネリックなシグネチャに分ける。
// 1つのジェネリックシグネチャ(as?: T)だと、Scroller<'ul'>のようにasを省略した場合に、
// 型はulのままdivが描画され、refやイベントの型が実体とずれてしまう。
// HINT: typeof ScrollerやComponentProps<typeof Scroller>、memo(Scroller)のように型を抽出する場合は
// 最後のシグネチャが使われるため、asを省略できるdivのシグネチャを最後に置く
export function Scroller<T extends ElementType>(props: Props<T> & { as: T }): ReactElement
export function Scroller(props: Props<'div'>): ReactElement
export function Scroller<T extends ElementType>({
  as,
  direction = 'vertical',
  styleType = 'auto',
  className,
  children,
  ref,
  ...rest
}: Props<T>): ReactElement {
  const Component: ElementType = as || 'div'
  const actualClassName = useMemo(
    () =>
      classNameGenerator({
        direction,
        styleType,
        className,
      }),
    [direction, styleType, className],
  )

  const callbackRef = useCallback(
    (node: HTMLElement | null) => {
      if (!node) return

      const autoTabIndex = () => {
        let nextTabIndex: '0' | undefined = undefined

        switch (direction) {
          case 'vertical':
            nextTabIndex = node.scrollHeight > node.clientHeight ? '0' : undefined
            break
          case 'horizontal':
            nextTabIndex = node.scrollWidth > node.clientWidth ? '0' : undefined
            break
          case 'both':
            nextTabIndex =
              node.scrollHeight > node.clientHeight || node.scrollWidth > node.clientWidth
                ? '0'
                : undefined
            break
        }

        if (nextTabIndex === undefined) {
          node.removeAttribute('tabIndex')
        } else {
          node.setAttribute('tabIndex', nextTabIndex)
        }
      }

      autoTabIndex()

      const resizeObserver = new ResizeObserver(autoTabIndex)
      resizeObserver.observe(node)

      return () => {
        node.removeAttribute('tabIndex')
        resizeObserver.disconnect()
      }
    },
    [direction],
  )

  const mergedRef = useMergeRefs(callbackRef, ref)

  const body = (
    <Component {...rest} ref={mergedRef} className={actualClassName}>
      {children}
    </Component>
  )

  // HINT: 見出しはchildrenとして渡されるため、このファイル内にHeadingが無くても問題ない
  // eslint-disable-next-line smarthr-ui/a11y-heading-in-sectioning-content
  return isSectioningContent(Component) ? <SectioningFragment>{body}</SectioningFragment> : body
}
