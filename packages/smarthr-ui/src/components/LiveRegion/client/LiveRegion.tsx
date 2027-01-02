'use client'

import { type FC, type ReactNode, useCallback, useState } from 'react'

import { VisuallyHiddenText } from '../../VisuallyHiddenText'

import type { ExtendElementPropsWithoutRef } from '../../../types'

type Props = ExtendElementPropsWithoutRef<
  'span',
  {
    /**
     * 内容が変化してから、読み上げ用の要素に反映するまでの時間(ミリ秒)。
     * この時間が経過する前に内容が再び変化した場合は、最後の変化から数え直す。
     * @default 100
     */
    announceDelay?: number
    /**
     * `true` の場合、マウントした時点の内容は通知しない。マウント後に内容が変化した場合は通知する。
     */
    skipInitialAnnounce?: boolean
    /**
     * `true` の場合、内容を視覚的に隠す。画面には表示せず、通知だけを行う場合に指定する。
     */
    visuallyHidden?: boolean
    /**
     * 読み上げ用の要素に設定する `role`。即座に伝える必要がある内容の場合は `alert` を指定する。
     * 通知を行うためのコンポーネントのため、`status`・`alert` 以外は指定できない。
     * @default 'status'
     */
    role?: 'status' | 'alert'
    /**
     * 内容(`children`)を囲む要素に設定する `id`。読み上げ用の要素・もっとも外側の要素には設定されない。
     */
    id?: string
  }
>

/**
 * 内容(`children`)の変化を、スクリーンリーダーに通知するコンポーネント。
 * 内容の文字列を、視覚的に隠した読み上げ用の要素(`role="status"`)に、遅延して反映する。
 *
 * 読み上げ用の要素の要素名(現在は `span`)は、将来変更する可能性がある。
 * スタイルやテストで参照する場合は、要素名ではなく `role` を使うこと。
 *
 * 文字列の取得には `innerText` を使っている。jsdom は `innerText` を実装していないため、
 * jsdom 上のテスト(Vitest・Jest)では、読み上げ用の要素に文字列が反映されない。
 * 反映後の文字列を検証する場合は、テスト側で `innerText` を `textContent` で代用する定義が必要になる。
 */
export const LiveRegion: FC<Props> = ({
  announceDelay = 100,
  skipInitialAnnounce,
  role,
  visuallyHidden,
  id,
  children,
  ...rest
}) => {
  // HINT: skipInitialAnnounce時のみ、見た目と同じ内容で初期化する。
  // それ以外の場合は空の状態でマウントしてから遅延してテキストを設定する必要があるため('' のままにする)
  const [liveText, setLiveText] = useState<ReactNode>(() => (skipInitialAnnounce ? children : ''))

  const callbackRef = useCallback(
    (node: HTMLElement | null) => {
      if (!node) {
        return
      }

      const visibleTextElm = node.querySelector<HTMLElement>(
        '.smarthr-ui-LiveRegion-visibleContent',
      )

      if (!visibleTextElm) {
        return
      }

      let beforeVisibleText = ''
      const action = () => {
        const visibleText = visibleTextElm.innerText

        if (beforeVisibleText !== visibleText) {
          beforeVisibleText = visibleText
          setLiveText(visibleText)
        }
      }

      let timeoutId: ReturnType<typeof setTimeout> | null = null
      const clearTimeoutAction = () => {
        if (timeoutId !== null) {
          clearTimeout(timeoutId)
        }
      }
      const timeoutAction = () => {
        // HINT: 要素を空の状態でDOMに挿入してから遅延してテキストを設定することで、
        // スクリーンリーダーの購読処理が間に合わずアナウンスが欠落するのを防ぐ。
        clearTimeoutAction()
        timeoutId = setTimeout(action, announceDelay)
      }

      if (!skipInitialAnnounce) {
        timeoutAction()
      }

      const observer = new MutationObserver(timeoutAction)
      observer.observe(visibleTextElm, {
        childList: true,
        subtree: true,
        characterData: true,
      })

      return () => {
        clearTimeoutAction()
        observer.disconnect()
      }

      // HINT: 変化した場合callbackRefが再生成されてしまうので本来はuseRefを利用して
      // 依存配列を空にすべきだが、LiveRegionの実用上これらの値の参照が変化する可能性は現状無い
      // 必要が生じたらannounceDelayは可変、skipInitialAnnounceは不変の状態でuseRefを使うこと
    },
    [announceDelay, skipInitialAnnounce],
  )

  const VisibleContent = 'span' as const
  const { Wrapper, wrapperAs, Invisible, invisibleAs } = visuallyHidden
    ? {
        Wrapper: VisuallyHiddenText,
        wrapperAs: VisibleContent,
        Invisible: VisibleContent,
        invisibleAs: undefined,
      }
    : {
        Wrapper: VisibleContent,
        wrapperAs: undefined,
        Invisible: VisuallyHiddenText,
        invisibleAs: VisibleContent,
      }

  return (
    <Wrapper {...rest} as={wrapperAs} ref={callbackRef}>
      <VisibleContent
        id={id}
        className="smarthr-ui-LiveRegion-visibleContent shr-contents"
        aria-hidden={true}
      >
        {children}
      </VisibleContent>
      <Invisible
        as={invisibleAs}
        role={role || 'status'}
        className="smarthr-ui-LiveRegion-visuallyHiddenText"
      >
        {liveText}
      </Invisible>
    </Wrapper>
  )
}
