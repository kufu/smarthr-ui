'use client'

import { VisuallyHiddenText } from '../../VisuallyHiddenText'

import { useSquareDetection } from './useSquareDetection'

import type { ExtendElementPropsWithRef } from '../../../types'
import type { FC, MouseEvent, ReactNode } from 'react'

const EVENT_CANCELLER = (e: MouseEvent<HTMLButtonElement>) => {
  e.preventDefault()
  e.stopPropagation()
}

type Props = ExtendElementPropsWithRef<
  'button',
  {
    classNames: {
      wrapper: string
      inner: string
    }
    // HINT: loading中かどうかはloaderの有無で判定する。要素の生成自体は呼び出し元(Button.tsx)が行う
    loader?: ReactNode
    prefix?: ReactNode
    suffix?: ReactNode
  }
>

export const ActualButton: FC<Props> = ({
  classNames,
  loader,
  prefix,
  suffix,
  children,
  disabled,
  onClick,
  ...rest
}) => {
  const { square, callbackRef, dataOnlyBodyAttr } = useSquareDetection({ prefix, suffix })

  let actualChildren = children
  let hiddenChildren: ReactNode = null
  let actualPrefix = prefix
  let actualSuffix = suffix

  if (loader) {
    actualPrefix = undefined

    // HINT: squareは null | boolean のため、switchで判定する
    // nullの場合にactualSuffixにloaderを突っ込んでしまうとsquareの計算が狂ってしまう
    switch (square) {
      case true:
        // HINT: アイコンのみのボタンは、表示上はアイコンをloaderに差し替える
        // 元のchildrenを取り除くと、アイコンの代替テキスト(ボタンの名前)と、childrenに含まれる処理中の通知が失われるため、
        // 視覚的に隠したうえで残す
        actualChildren = loader
        hiddenChildren = children
        break
      case false:
        actualSuffix = loader
        break
    }
  }

  return (
    // eslint-disable-next-line smarthr-ui/best-practice-for-button-element
    <button
      {...rest}
      className={classNames.wrapper}
      aria-disabled={disabled}
      data-loading={loader ? true : undefined}
      onClick={disabled ? EVENT_CANCELLER : onClick}
    >
      {actualPrefix}
      {/* HINT: 「元の名前 + 処理中」の順で読み上げられるよう、loaderを表示するinnerより前に配置する
          innerの中に配置すると、innerの子要素の数が変わり、アイコンのみかどうかの判定(useSquareDetection)が変わってしまう */}
      {hiddenChildren && <VisuallyHiddenText>{hiddenChildren}</VisuallyHiddenText>}
      <span
        ref={callbackRef}
        className={classNames.inner}
        data-only-body={dataOnlyBodyAttr}
        data-square={square || undefined}
      >
        {actualChildren}
      </span>
      {actualSuffix}
    </button>
  )
}
