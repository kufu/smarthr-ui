import { act, render, screen } from '@testing-library/react'
import { Profiler } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'

import { IntlProvider } from '../../../intl'

import { DownloadAnchorButton } from './DownloadAnchorButton'

import type { ExistingFile } from '../types'

describe('DownloadAnchorButton', () => {
  const fileA = new File(['a'], 'a.txt', { type: 'text/plain' })
  const fileB = new File(['b'], 'b.txt', { type: 'text/plain' })
  const crossOriginFile: ExistingFile = { name: 'cross.txt', url: 'https://example.com/cross.txt' }
  const sameOriginFile: ExistingFile = { name: 'same.txt', url: '/fixtures/same.txt' }

  const originalCreateObjectURL = URL.createObjectURL
  const originalRevokeObjectURL = URL.revokeObjectURL
  const createObjectURL = vi.fn<(file: Blob) => string>()
  const revokeObjectURL = vi.fn<(url: string) => void>()
  let revokedUrls: Set<string>

  beforeEach(() => {
    let count = 0
    revokedUrls = new Set()
    // HINT: jsdomはURL.createObjectURL・URL.revokeObjectURLを実装していないため差し込む
    createObjectURL.mockImplementation((file) => `blob:mock/${(file as File).name}/${++count}`)
    revokeObjectURL.mockImplementation((url) => {
      revokedUrls.add(url)
    })
    URL.createObjectURL = createObjectURL
    URL.revokeObjectURL = revokeObjectURL
  })

  afterEach(() => {
    URL.createObjectURL = originalCreateObjectURL
    URL.revokeObjectURL = originalRevokeObjectURL
    createObjectURL.mockReset()
    revokeObjectURL.mockReset()
  })

  const link = () => screen.getByRole('link')

  const renderButton = (file: File | ExistingFile) => {
    // HINT: コミットごとに、その時点でa要素に出力されているhrefと、それが破棄済みかどうかを記録する
    const commits: Array<{ href: string | null; revoked: boolean }> = []
    const ui = (f: File | ExistingFile) => (
      <IntlProvider locale="ja">
        <Profiler
          id="DownloadAnchorButton"
          onRender={() => {
            const href = document.querySelector('a')?.getAttribute('href') ?? null
            commits.push({ href, revoked: href !== null && revokedUrls.has(href) })
          }}
        >
          <DownloadAnchorButton file={f} />
        </Profiler>
      </IntlProvider>
    )
    const result = render(ui(file))

    return {
      commits,
      unmount: result.unmount,
      rerenderWith: (f: File | ExistingFile) => result.rerender(ui(f)),
    }
  }

  describe('Fileの場合', () => {
    it('Fileから生成したblob URLがhrefに設定され、アンマウント時に破棄されること', () => {
      const { unmount } = renderButton(fileA)

      expect(createObjectURL).toHaveBeenCalledTimes(1)
      expect(createObjectURL).toHaveBeenCalledWith(fileA)
      expect(link()).toHaveAttribute('href', 'blob:mock/a.txt/1')
      expect(link()).toHaveAttribute('download', 'a.txt')
      expect(link()).not.toHaveAttribute('target')
      expect(link()).toHaveAccessibleName('a.txtをダウンロード')
      expect(revokeObjectURL).not.toHaveBeenCalled()

      unmount()

      expect(revokeObjectURL.mock.calls).toEqual([['blob:mock/a.txt/1']])
    })

    it('別のFileに変わると、新しいblob URLに切り替わり、古いblob URLが1回だけ破棄されること', () => {
      const { rerenderWith } = renderButton(fileA)

      rerenderWith(fileB)

      expect(link()).toHaveAttribute('href', 'blob:mock/b.txt/2')
      expect(link()).toHaveAttribute('download', 'b.txt')
      expect(link()).not.toHaveAttribute('target')
      expect(createObjectURL).toHaveBeenCalledTimes(2)
      expect(revokeObjectURL.mock.calls).toEqual([['blob:mock/a.txt/1']])
    })

    it('同じFileで再レンダーしても、blob URLが作り直されないこと', () => {
      const { rerenderWith } = renderButton(fileA)

      rerenderWith(fileA)

      expect(link()).toHaveAttribute('href', 'blob:mock/a.txt/1')
      expect(createObjectURL).toHaveBeenCalledTimes(1)
      expect(revokeObjectURL).not.toHaveBeenCalled()
    })
  })

  describe('Fileでない既存ファイルの場合', () => {
    it('クロスオリジンのURLの場合、urlがhrefに設定され、target="_blank"になること', () => {
      const { unmount } = renderButton(crossOriginFile)

      expect(link()).toHaveAttribute('href', crossOriginFile.url)
      expect(link()).toHaveAttribute('download', 'cross.txt')
      expect(link()).toHaveAttribute('target', '_blank')

      unmount()

      expect(createObjectURL).not.toHaveBeenCalled()
      expect(revokeObjectURL).not.toHaveBeenCalled()
    })

    it('同一オリジンのURLの場合、urlがhrefに設定され、targetが設定されないこと', () => {
      renderButton(sameOriginFile)

      expect(link()).toHaveAttribute('href', sameOriginFile.url)
      expect(link()).not.toHaveAttribute('target')
    })

    it('別の既存ファイルに変わると、href・targetが切り替わること', () => {
      const { rerenderWith } = renderButton(crossOriginFile)

      rerenderWith(sameOriginFile)

      expect(link()).toHaveAttribute('href', sameOriginFile.url)
      expect(link()).not.toHaveAttribute('target')

      rerenderWith(crossOriginFile)

      expect(link()).toHaveAttribute('href', crossOriginFile.url)
      expect(link()).toHaveAttribute('target', '_blank')
      expect(createObjectURL).not.toHaveBeenCalled()
    })
  })

  describe('Fileと既存ファイルの切り替え', () => {
    it('Fileから既存ファイルに変わると、urlがhrefに設定され、blob URLが1回だけ破棄されること', () => {
      const { rerenderWith } = renderButton(fileA)

      rerenderWith(crossOriginFile)

      expect(link()).toHaveAttribute('href', crossOriginFile.url)
      expect(link()).toHaveAttribute('target', '_blank')
      expect(revokeObjectURL.mock.calls).toEqual([['blob:mock/a.txt/1']])
    })

    it('既存ファイルからFileに変わると、blob URLがhrefに設定され、targetが外れること', () => {
      const { rerenderWith } = renderButton(crossOriginFile)

      rerenderWith(fileA)

      expect(link()).toHaveAttribute('href', 'blob:mock/a.txt/1')
      expect(link()).not.toHaveAttribute('target')
      expect(revokeObjectURL).not.toHaveBeenCalled()
    })

    it('File→既存ファイル→同じFileと変わると、blob URLが作り直され、破棄済みのURLが使われないこと', () => {
      const { rerenderWith } = renderButton(fileA)

      rerenderWith(sameOriginFile)
      rerenderWith(fileA)

      expect(link()).toHaveAttribute('href', 'blob:mock/a.txt/2')
      expect(revokeObjectURL.mock.calls).toEqual([['blob:mock/a.txt/1']])
    })
  })

  describe('描画の途中経過', () => {
    it('既存ファイルの場合、hrefが空の状態を経由せず、最初のコミットからurlがhrefに設定されること', () => {
      const { commits } = renderButton(crossOriginFile)

      expect(commits.length).toBeGreaterThan(0)
      expect(commits.filter(({ href }) => href !== crossOriginFile.url)).toEqual([])
    })

    it('fileが切り替わる途中でも、破棄済みのblob URLがhrefに出力されないこと', () => {
      const { commits, rerenderWith } = renderButton(fileA)

      rerenderWith(fileB)
      rerenderWith(sameOriginFile)
      rerenderWith(fileB)
      rerenderWith(fileA)

      expect(link()).toHaveAttribute('href', 'blob:mock/a.txt/4')
      expect(commits.filter(({ revoked }) => revoked)).toEqual([])
    })
  })

  describe('SSR', () => {
    const ui = (file: ExistingFile) => (
      <IntlProvider locale="ja">
        <DownloadAnchorButton file={file} />
      </IntlProvider>
    )

    it('サーバでの描画時はhrefが空で出力され、hydration後にhref・targetが反映されること', async () => {
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
      const onRecoverableError = vi.fn()
      const container = document.createElement('div')
      document.body.appendChild(container)

      container.innerHTML = renderToString(ui(crossOriginFile))

      const serverAnchor = container.querySelector('a')!
      expect(serverAnchor).toHaveAttribute('href', '')
      expect(serverAnchor).not.toHaveAttribute('target')

      const root = await act(async () =>
        hydrateRoot(container, ui(crossOriginFile), { onRecoverableError }),
      )

      const hydratedAnchor = container.querySelector('a')!
      // HINT: hydrationに失敗するとa要素が作り直されるため、同じ要素が使われていることも確かめる
      expect(hydratedAnchor).toBe(serverAnchor)
      expect(hydratedAnchor).toHaveAttribute('href', crossOriginFile.url)
      expect(hydratedAnchor).toHaveAttribute('target', '_blank')
      expect(onRecoverableError).not.toHaveBeenCalled()
      expect(consoleError).not.toHaveBeenCalled()

      act(() => root.unmount())
      container.remove()
      consoleError.mockRestore()
    })
  })
})
