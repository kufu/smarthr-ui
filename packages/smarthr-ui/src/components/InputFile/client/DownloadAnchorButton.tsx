'use client'

import { type FC, useLayoutEffect, useState, useSyncExternalStore } from 'react'

import { Localizer } from '../../../intl'
import { AnchorButton } from '../../Button'
import { FaFileArrowDownIcon } from '../../Icon'
import { VisuallyHiddenText } from '../../VisuallyHiddenText'

import { PREVIEW_BUTTON_CLASSNAME } from './style'

import type { ExistingFile } from '../types'

type AnchorAttributes = {
  href: string
  target?: '_blank'
}

// HINT: download属性はsame-origin URL・same-origin blob:・data:スキームでのみ機能し、
// それ以外(クロスオリジン)では無視されて通常のナビゲーションが発生する
// (https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#download)
export const canUseDownloadAttribute = (url: string): boolean => {
  try {
    const parsed = new URL(url, window.location.href)
    return parsed.protocol === 'data:' || parsed.origin === window.location.origin
  } catch {
    return false
  }
}

// HINT: canUseDownloadAttributeはwindowを参照するため、サーバでの描画時は判定できない。
// useSyncExternalStoreを使い、サーバでの描画時とhydration中は未確定(hrefが空)の状態で描画し、
// 直後に実際の値を反映する。hydrationを伴わない描画では、最初から実際の値が使われる
const subscribe = () => () => {}
const getSnapshot = () => true
const getServerSnapshot = () => false

export const DownloadAnchorButton: FC<{ file: File | ExistingFile }> = ({ file }) => {
  // HINT: stateに持つのはFileから生成したblob URLのみ。表示に使うhref・targetはレンダー中に導出する
  const [blob, setBlob] = useState<{ file: File; url: string }>()
  const isClient = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  useLayoutEffect(() => {
    if (!(file instanceof File)) {
      return
    }

    const url = URL.createObjectURL(file)
    // oxlint-disable-next-line react/set-state-in-effect -- blob URLの生成・破棄(外部リソースとの同期)に合わせてstateを更新する、意図したeffect
    setBlob({ file, url })

    return () => {
      URL.revokeObjectURL(url)
      // HINT: 同じFileに戻った際に、破棄済みのURLが使われないようにする
      setBlob(undefined)
    }
  }, [file])

  let anchorAttributes: AnchorAttributes = { href: '' }

  if (file instanceof File) {
    // HINT: fileが切り替わった直後のレンダーでは、stateに前のFileのblob URLが残っている。
    // 生成元のFileが一致する場合のみ使うことで、別のファイルのURLを表示に使わない
    if (blob?.file === file) {
      anchorAttributes = { href: blob.url }
    }
  } else if (isClient) {
    anchorAttributes = {
      href: file.url,
      target: canUseDownloadAttribute(file.url) ? undefined : '_blank',
    }
  }

  return (
    <AnchorButton
      href={anchorAttributes.href}
      target={anchorAttributes.target}
      download={file.name}
      variant="text"
      className={PREVIEW_BUTTON_CLASSNAME}
      prefix={<FaFileArrowDownIcon className="shr-shrink-0" />}
    >
      <span aria-hidden="true">{file.name}</span>
      <VisuallyHiddenText>
        <Localizer
          id="smarthr-ui/InputFile/downloadLabel"
          defaultText="{fileName}をダウンロード"
          values={{ fileName: file.name }}
        />
      </VisuallyHiddenText>
    </AnchorButton>
  )
}
