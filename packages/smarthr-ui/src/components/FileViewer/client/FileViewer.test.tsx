import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { EnvironmentProvider } from '../../../hooks/client/useEnvironment'
import { IntlProvider } from '../../../intl'

import { FileViewer } from './FileViewer'

import type { ComponentPropsWithoutRef } from 'react'

const renderFileViewer = (
  props: Pick<ComponentPropsWithoutRef<typeof FileViewer>, 'scaleStep' | 'scaleSteps'>,
) =>
  render(
    <IntlProvider locale="ja">
      <EnvironmentProvider>
        {/* HINT: widthを指定しないとjsdomに無いResizeObserverを使うため、固定幅にする */}
        <FileViewer {...props} file={{ url: 'dummy.txt', contentType: 'text/plain' }} width={500} />
      </EnvironmentProvider>
    </IntlProvider>,
  )

describe('FileViewer', () => {
  // HINT: 1 - 0.1 - 0.1 - 0.1 は浮動小数点では 0.7000000000000001 になるため、
  // 誤差を取り除けていないと最小の拡大率に達しても縮小ボタンが無効にならない
  it('縮小を繰り返して最小の拡大率に達すると、縮小ボタンが無効になる', async () => {
    renderFileViewer({ scaleStep: 0.1, scaleSteps: [0.7, 1, 2] })

    const scaleDownButton = screen.getByRole('button', { name: '縮小' })

    await userEvent.click(scaleDownButton)
    await userEvent.click(scaleDownButton)
    expect(scaleDownButton).not.toHaveAttribute('aria-disabled', 'true')

    await userEvent.click(scaleDownButton)
    expect(screen.getByText('70%')).toBeInTheDocument()
    expect(scaleDownButton).toHaveAttribute('aria-disabled', 'true')
  })

  it('拡大すると、scaleStep分だけ拡大率が上がる', async () => {
    renderFileViewer({ scaleStep: 0.2 })

    await userEvent.click(screen.getByRole('button', { name: '拡大' }))
    await userEvent.click(screen.getByRole('button', { name: '拡大' }))

    expect(screen.getByText('140%')).toBeInTheDocument()
  })

  describe('動画', () => {
    const renderVideo = (
      props: Pick<ComponentPropsWithoutRef<typeof FileViewer>, 'onLoadError'> = {},
    ) => {
      render(
        <IntlProvider locale="ja">
          <EnvironmentProvider>
            <FileViewer
              {...props}
              file={{ url: 'dummy.webm', contentType: 'video/webm', alt: '操作説明の動画' }}
              width={500}
            />
          </EnvironmentProvider>
        </IntlProvider>,
      )

      return screen.getByLabelText<HTMLVideoElement>('操作説明の動画')
    }

    it('標準の再生コントロールを持つvideo要素で表示し、ダウンロードメニューは隠す', () => {
      const video = renderVideo()

      expect(video.tagName).toBe('VIDEO')
      expect(video).toHaveAttribute('src', 'dummy.webm')
      expect(video).toHaveAttribute('controls')
      expect(video).toHaveAttribute('controlslist', 'nodownload')
    })

    it('回転ボタンを表示しない', () => {
      renderVideo()

      expect(screen.getByRole('button', { name: '拡大' })).toBeInTheDocument()
      expect(screen.queryByRole('button', { name: '左回転' })).not.toBeInTheDocument()
    })

    it('拡大すると、動画の表示幅が広がる', async () => {
      const video = renderVideo()
      expect(video).toHaveStyle({ width: '500px' })

      await userEvent.click(screen.getByRole('button', { name: '拡大' }))

      expect(video).toHaveStyle({ width: '600px' })
    })

    it('メタデータを読み込むと、動画が見えるようになる', () => {
      const video = renderVideo()
      expect(video.parentElement).toHaveClass('shr-invisible')

      fireEvent.loadedMetadata(video)

      expect(video.parentElement).not.toHaveClass('shr-invisible')
    })

    it('読み込みに失敗すると、onLoadErrorが呼ばれる', () => {
      const onLoadError = vi.fn()
      fireEvent.error(renderVideo({ onLoadError }))

      expect(onLoadError).toHaveBeenCalledTimes(1)
    })

    it('読み込みに失敗すると、onLoadErrorが無くてもローディングを終了してエラーメッセージを表示する', () => {
      const video = renderVideo()
      expect(screen.getByText('処理中')).toBeInTheDocument()

      fireEvent.error(video)

      const message = screen.getByRole('alert')
      expect(message).toHaveTextContent('動画を再生できませんでした。')
      expect(message.parentElement).not.toHaveClass('shr-invisible')
      expect(screen.queryByText('処理中')).not.toBeInTheDocument()
    })

    it('読み込みに失敗した後に別の動画へ切り替えると、動画を表示する', () => {
      const renderElement = (url: string) => (
        <IntlProvider locale="ja">
          <EnvironmentProvider>
            <FileViewer file={{ url, contentType: 'video/mp4', alt: '動画' }} width={500} />
          </EnvironmentProvider>
        </IntlProvider>
      )
      const { rerender } = render(renderElement('broken.mp4'))
      fireEvent.error(screen.getByLabelText('動画'))

      rerender(renderElement('valid.mp4'))

      expect(screen.queryByRole('alert')).not.toBeInTheDocument()
      expect(screen.getByLabelText('動画')).toHaveAttribute('src', 'valid.mp4')
    })
  })
})
