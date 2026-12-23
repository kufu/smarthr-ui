'use client'

import { type FC, type SyntheticEvent, memo, useMemo, useState } from 'react'

import { useLatest } from '../../../hooks/useLatest'
import { Localizer } from '../../../intl'

import type { ViewerProps } from './types'

export const VideoViewer: FC<Omit<ViewerProps, 'rotation'>> = memo(
  ({ scale, file, width, handleLoad, handleLoadError }) => {
    const [failed, setFailed] = useState(false)

    const latest = useLatest({ handleLoad, handleLoadError })

    const functions = useMemo(
      () => ({
        handleError: (e: SyntheticEvent<HTMLVideoElement>) => {
          setFailed(true)
          // ローディング表示を終了し、エラーメッセージを見えるようにする
          latest.handleLoad()
          latest.handleLoadError?.(e)
        },
      }),
      [latest],
    )

    if (failed) {
      return (
        <p role="alert">
          <Localizer
            id="smarthr-ui/FileViewer/videoLoadErrorText"
            defaultText="動画を再生できませんでした。"
          />
        </p>
      )
    }

    return (
      // 拡大時に再生コントロールまで拡大されないよう、CSSのscaleではなくwidthで拡大する
      // eslint-disable-next-line jsx-a11y/media-has-caption -- 字幕ファイルを受け取るpropsが無いため
      <video
        src={file.url}
        controls
        controlsList="nodownload"
        preload="metadata"
        playsInline
        className="shr-block"
        style={{ width: width * scale }}
        aria-label={file.alt}
        onLoadedMetadata={handleLoad}
        onError={functions.handleError}
      />
    )
  },
)
