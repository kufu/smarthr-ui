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

  describe('ファイルの切り替え', () => {
    const renderImage = (file: ComponentPropsWithoutRef<typeof FileViewer>['file']) => (
      <IntlProvider locale="ja">
        <EnvironmentProvider>
          <FileViewer file={file} width={500} />
        </EnvironmentProvider>
      </IntlProvider>
    )
    const queryLoader = (container: HTMLElement) => container.querySelector('.smarthr-ui-Loader')

    it('別のファイルに切り替えると、読み込みが終わるまで読み込み中の表示に戻る', () => {
      const { container, rerender } = render(
        renderImage({ url: 'a.png', contentType: 'image/png', alt: '画像A' }),
      )

      expect(queryLoader(container)).toBeInTheDocument()
      fireEvent.load(screen.getByAltText('画像A'))
      expect(queryLoader(container)).not.toBeInTheDocument()

      rerender(renderImage({ url: 'b.png', contentType: 'image/png', alt: '画像B' }))

      // HINT: 読み込み中は、前のファイルの内容(大きさ・回転)が残った状態の表示を隠す
      expect(queryLoader(container)).toBeInTheDocument()
      expect(screen.getByAltText('画像B').closest('.shr-invisible')).toBeInTheDocument()

      fireEvent.load(screen.getByAltText('画像B'))
      expect(queryLoader(container)).not.toBeInTheDocument()
      expect(screen.getByAltText('画像B').closest('.shr-invisible')).not.toBeInTheDocument()
    })

    it('同じURLのファイルを渡し直しても、読み込み中の表示に戻らない', () => {
      const { container, rerender } = render(
        renderImage({ url: 'a.png', contentType: 'image/png', alt: '画像A' }),
      )

      fireEvent.load(screen.getByAltText('画像A'))

      // HINT: URLが同じ場合は画像が再読み込みされず、loadイベントも発生しない
      rerender(renderImage({ url: 'a.png', contentType: 'image/png', alt: '画像A' }))

      expect(queryLoader(container)).not.toBeInTheDocument()
    })

    it('同じURLのまま画像の種類だけを変えても、読み込み中の表示に戻らない', () => {
      const { container, rerender } = render(
        renderImage({ url: 'a', contentType: 'image/png', alt: '画像A' }),
      )

      fireEvent.load(screen.getByAltText('画像A'))

      // HINT: 表示用のコンポーネントもURLも変わらないため、画像は再読み込みされず、loadイベントも発生しない
      rerender(renderImage({ url: 'a', contentType: 'image/jpeg', alt: '画像A' }))

      expect(queryLoader(container)).not.toBeInTheDocument()
      expect(screen.getByAltText('画像A').closest('.shr-invisible')).not.toBeInTheDocument()
    })

    it('読み込みが終わる前に元のファイルへ戻した場合も、読み込みが終わるまで読み込み中の表示に戻る', () => {
      const { container, rerender } = render(
        renderImage({ url: 'a.png', contentType: 'image/png', alt: '画像A' }),
      )

      fireEvent.load(screen.getByAltText('画像A'))

      rerender(renderImage({ url: 'b.png', contentType: 'image/png', alt: '画像B' }))
      // HINT: 画像Bの読み込みが終わる前に、画像Aへ戻す。画像Aは読み込み直しになる
      rerender(renderImage({ url: 'a.png', contentType: 'image/png', alt: '画像A' }))

      expect(queryLoader(container)).toBeInTheDocument()
      expect(screen.getByAltText('画像A').closest('.shr-invisible')).toBeInTheDocument()

      fireEvent.load(screen.getByAltText('画像A'))
      expect(queryLoader(container)).not.toBeInTheDocument()
    })
  })

  describe('読み込みの失敗', () => {
    const queryLoader = (container: HTMLElement) => container.querySelector('.smarthr-ui-Loader')
    const renderImage = (
      props: Pick<ComponentPropsWithoutRef<typeof FileViewer>, 'file' | 'onLoadError'>,
    ) => (
      <IntlProvider locale="ja">
        <EnvironmentProvider>
          <FileViewer {...props} width={500} />
        </EnvironmentProvider>
      </IntlProvider>
    )

    it('読み込みに失敗した場合、読み込み中の表示を終えて、onLoadErrorを呼ぶ', () => {
      const onLoadError = vi.fn()
      const { container } = render(
        renderImage({
          file: { url: 'a.png', contentType: 'image/png', alt: '画像A' },
          onLoadError,
        }),
      )

      expect(queryLoader(container)).toBeInTheDocument()
      fireEvent.error(screen.getByAltText('画像A'))

      // HINT: 読み込み中のままにすると、代替テキストなどのエラーの表示が隠れたままになる
      expect(queryLoader(container)).not.toBeInTheDocument()
      expect(screen.getByAltText('画像A').closest('.shr-invisible')).not.toBeInTheDocument()
      expect(onLoadError).toHaveBeenCalledTimes(1)
    })

    it('onLoadErrorを指定していない場合も、読み込みに失敗したら読み込み中の表示を終える', () => {
      const { container } = render(
        renderImage({ file: { url: 'a.png', contentType: 'image/png', alt: '画像A' } }),
      )

      fireEvent.error(screen.getByAltText('画像A'))

      expect(queryLoader(container)).not.toBeInTheDocument()
    })

    it('切り替えた先のファイルの読み込みに失敗した場合も、読み込み中の表示を終える', () => {
      const { container, rerender } = render(
        renderImage({ file: { url: 'a.png', contentType: 'image/png', alt: '画像A' } }),
      )

      fireEvent.load(screen.getByAltText('画像A'))
      rerender(renderImage({ file: { url: 'b.png', contentType: 'image/png', alt: '画像B' } }))
      expect(queryLoader(container)).toBeInTheDocument()

      fireEvent.error(screen.getByAltText('画像B'))
      expect(queryLoader(container)).not.toBeInTheDocument()
    })
  })
})
