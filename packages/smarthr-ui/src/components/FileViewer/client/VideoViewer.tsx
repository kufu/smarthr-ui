'use client'

import { type FC, memo } from 'react'

import type { ViewerProps } from './types'

export const VideoViewer: FC<Omit<ViewerProps, 'rotation'>> = memo(
  ({ scale, file, width, handleLoad, handleLoadError }) => (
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
      onError={handleLoadError}
    />
  ),
)
