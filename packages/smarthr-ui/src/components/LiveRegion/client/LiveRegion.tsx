'use client'

import { type FC, useCallback, useState } from 'react'

import { VisuallyHiddenText } from '../../VisuallyHiddenText'

import type { ExtendElementPropsWithoutRef } from '../../../types'

type Props = ExtendElementPropsWithoutRef<
  'span',
  {
    announceDelay?: number
    skipInitialAnnounce?: boolean
    visuallyHidden?: boolean
  }
>

// HINT: 読み上げ用の要素に反映したテキストを、空に戻すまでの時間
// 読み上げ用の要素は、変化をスクリーンリーダーに通知するためだけに使う。通知した後もテキストを残すと、
// 見えている内容と同じテキストが二重に読み上げられてしまうため、通知が済む十分な時間を置いてから空に戻す
// 時間についての仕様上の定めは無いため、React Ariaの通知の仕組み(LiveAnnouncer)が通知を削除するまでの時間と同じ値にしている
const LIVE_TEXT_CLEAR_DELAY = 7000

export const LiveRegion: FC<Props> = ({
  announceDelay = 100,
  skipInitialAnnounce,
  role,
  visuallyHidden,
  id,
  children,
  ...rest
}) => {
  // HINT: 空の状態でマウントしてから、遅延してテキストを設定する(下のtimeoutActionを参照)
  const [liveText, setLiveText] = useState('')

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

      let clearLiveTextTimeoutId: ReturnType<typeof setTimeout> | null = null
      const clearLiveTextTimeoutAction = () => {
        if (clearLiveTextTimeoutId !== null) {
          clearTimeout(clearLiveTextTimeoutId)
        }
      }

      let beforeVisibleText = ''
      const action = () => {
        const visibleText = visibleTextElm.innerText

        if (beforeVisibleText !== visibleText) {
          beforeVisibleText = visibleText
          setLiveText(visibleText)

          clearLiveTextTimeoutAction()
          clearLiveTextTimeoutId = setTimeout(() => setLiveText(''), LIVE_TEXT_CLEAR_DELAY)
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
        clearLiveTextTimeoutAction()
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
        // HINT: 見えている内容は、支援技術からもそのまま利用できるようにする
        // (aria-hiddenにすると、内容に含まれるリンクなどの操作可能な要素を、支援技術から利用できなくなる)
        // visuallyHiddenの場合は、見える内容自体が存在せず、通知だけが目的のため、支援技術からも隠す
        aria-hidden={visuallyHidden || undefined}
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
