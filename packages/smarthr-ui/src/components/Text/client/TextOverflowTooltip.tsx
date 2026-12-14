'use client'

import { type ElementType, type FC, useCallback, useMemo, useState } from 'react'
import { tv } from 'tailwind-variants'

import { Tooltip } from '../../Tooltip'

import type { ExtendElementPropsWithRef } from '../../../types'

type Props = ExtendElementPropsWithRef<
  'span',
  {
    as: ElementType
    maxLines?: number
  }
>

const classNameGenerator = tv({
  slots: {
    wrapper: 'smarthr-ui-Text-overflowTooltipWrapper shr-relative',
    shadowWrapper:
      'shr-invisible shr-absolute shr-left-0 shr-top-0 shr-h-full shr-w-full shr-overflow-hidden shr-whitespace-normal shr-opacity-0 [display:-webkit-box]',
    shadow: 'smarthr-ui-Text-overflowTooltipShadow shr-absolute shr-left-0 shr-top-0 shr-w-full',
  },
  variants: {
    // HINT: 2行以上の省略では本文が -webkit-box（ブロックレベル）になる。
    // wrapper がインラインのままだと本文の前後で分割され、wrapper を基準にした
    // shadowWrapper の幅が 0 になって、短い文章でも常に省略されていると判定されてしまう。
    // 本文はもともとブロックレベルなので、wrapper をブロックにしても表示は変わらない。
    // 1行の省略は本文が inline-block で分割されず、文中にも置けるようインラインのままにする
    multiline: {
      true: {
        wrapper: 'shr-block',
      },
    },
  },
})

const SHADOW_CLASS_NAMES = (() => {
  const { shadowWrapper, shadow } = classNameGenerator()

  return {
    shadowWrapper: shadowWrapper(),
    shadow: shadow(),
  }
})()

export const TextOverflowTooltip: FC<Props> = ({ as: Component, maxLines, children, ...rest }) => {
  const [isOverflowing, setIsOverflowing] = useState(false)
  const multiline = maxLines !== undefined && maxLines > 1
  const wrapperClassName = useMemo(() => classNameGenerator().wrapper({ multiline }), [multiline])

  // HINT: -webkit-line-clamp を使った要素ではel.scrollHeightとel.clientHeightの比較だと
  // フォントの高さの計算が期待と異なり適切な高さが取得できないためshadow要素と比較している
  // 参考: https://github.com/kufu/smarthr-ui/pull/4710
  const shadowCallbackRef = useCallback((node: HTMLElement | null) => {
    if (!node) {
      return
    }

    const checkOverflow = () => {
      // node(shadow) -> shadowWrapper(parentElement) -> Component(previousElementSibling)
      const target = node.parentElement?.previousElementSibling as HTMLElement | null

      if (target) {
        setIsOverflowing(node.clientHeight > target.clientHeight)
      }
    }

    checkOverflow()

    window.addEventListener('resize', checkOverflow)

    // HINT: childrenの変更を検知するため、nodeの子要素・テキストの変化を監視する
    const mutationObserver = new MutationObserver(checkOverflow)
    mutationObserver.observe(node, {
      childList: true,
      subtree: true,
      characterData: true,
    })

    return () => {
      window.removeEventListener('resize', checkOverflow)
      mutationObserver.disconnect()
    }
  }, [])

  const content = (
    <span className={wrapperClassName}>
      <Component {...rest}>{children}</Component>
      {/* 切り取られていないテキストの高さを取得するための要素 */}
      <span className={SHADOW_CLASS_NAMES.shadowWrapper} aria-hidden>
        {/* max が変わると本文の高さが変わるが、resize も shadow の中身の変化も起きないため、作り直して測り直す */}
        <span key={maxLines} ref={shadowCallbackRef} className={SHADOW_CLASS_NAMES.shadow}>
          {children}
        </span>
      </span>
    </span>
  )

  // HINT: isOverflowingがfalse→trueに切り替わるとJSXのルート要素の型が
  // span→Tooltipに変わるため、Reactはこのサブツリーをアンマウント/リマウントする。
  // 初回判定(false→true)はcallback ref内での同期的な実行によりペイント前に完結するため
  // ユーザーには見えないが、resizeなどペイント後にtrue→falseへ戻る場合は
  // 一瞬のちらつきが理論上発生しうる。発生頻度が低く実害が小さいため許容している
  return isOverflowing ? <Tooltip message={children}>{content}</Tooltip> : content
}
