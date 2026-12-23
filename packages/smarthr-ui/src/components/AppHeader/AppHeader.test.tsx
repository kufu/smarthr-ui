import { act, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'

import { EnvironmentProvider } from '../../hooks/client/useEnvironment'
import { IntlProvider } from '../../intl'

import { AppHeader } from './AppHeader'

import type { Launcher } from './types'
import type { ComponentPropsWithRef } from 'react'

describe('AppHeader', () => {
  let originalMatchMedia: typeof window.matchMedia

  beforeEach(() => {
    originalMatchMedia = window.matchMedia
    // HINT: AppHeader/hooks/useMediaQuery.ts が素の matchMedia() を呼ぶため、jsdom 用にスタブする
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))
  })

  afterEach(() => {
    window.matchMedia = originalMatchMedia
  })

  const NAVIGATIONS = [{ children: 'ナビゲーション1', href: 'https://example.com/nav1' }]

  const buildFeature = (id: string, name: string): Launcher['feature'] => ({
    id,
    name,
    url: `https://example.com/${id}`,
    favorite: true,
  })

  const DEFAULT_PROPS = { appName: 'テストアプリ', navigations: NAVIGATIONS }

  const renderAppHeader = (props: Partial<ComponentPropsWithRef<typeof AppHeader>> = {}) =>
    render(
      <IntlProvider locale="ja">
        <AppHeader {...DEFAULT_PROPS} {...props} />
      </IntlProvider>,
    )

  // HINT: fetchFeatures を任意のタイミングで resolve/reject できるようにする
  const deferredFetchFeatures = () => {
    let resolve!: (features: Array<Launcher['feature']>) => void
    let reject!: (error: unknown) => void
    const fetchFeatures = vi.fn(
      () =>
        new Promise<Array<Launcher['feature']>>((res, rej) => {
          resolve = res
          reject = rej
        }),
    )

    return {
      fetchFeatures,
      resolve: (features: Array<Launcher['feature']>) => resolve(features),
      reject: () => reject(new Error('failed')),
    }
  }

  describe('既存の features prop（後方互換）', () => {
    it('featuresが空の場合、「アプリ」ボタンが表示されない', () => {
      renderAppHeader({ features: [] })

      expect(screen.queryByRole('button', { name: 'アプリ' })).not.toBeInTheDocument()
    })

    it('featuresが1件以上ある場合、「アプリ」ボタンが表示される', () => {
      renderAppHeader({ features: [buildFeature('1', 'アプリA')] })

      expect(screen.getByRole('button', { name: 'アプリ' })).toBeInTheDocument()
    })

    it('「アプリ」ボタンを開くとfeaturesの内容がそのまま表示される', () => {
      renderAppHeader({ features: [buildFeature('1', 'アプリA')] })

      act(() => screen.getByRole('button', { name: 'アプリ', expanded: false }).click())

      expect(screen.getByRole('link', { name: /アプリA/ })).toBeInTheDocument()
    })
  })

  // HINT: DesktopのDropdownはonOpenをrequestAnimationFrame経由で呼び出すため、
  //  クリック後に1フレーム待たないとfetchFeaturesの呼び出しが観測できない
  const clickAppLauncherButton = (expanded: boolean) =>
    act(async () => {
      screen.getByRole('button', { name: 'アプリ', expanded }).click()
      await new Promise(requestAnimationFrame)
    })

  describe('fetchFeatures による遅延ロード', () => {
    it('初期表示では「アプリ」ボタンが表示されるが、fetchFeaturesは呼ばれない', () => {
      const { fetchFeatures } = deferredFetchFeatures()
      renderAppHeader({ fetchFeatures })

      expect(screen.getByRole('button', { name: 'アプリ' })).toBeInTheDocument()
      expect(fetchFeatures).not.toHaveBeenCalled()
    })

    it('「アプリ」ボタンを開くとfetchFeaturesが呼ばれ、Loader表示後に一覧が表示される', async () => {
      const { fetchFeatures, resolve } = deferredFetchFeatures()
      renderAppHeader({ fetchFeatures })

      await clickAppLauncherButton(false)

      expect(fetchFeatures).toHaveBeenCalledTimes(1)
      expect(screen.getByText('処理中')).toBeInTheDocument()

      await act(async () => resolve([buildFeature('1', 'アプリA')]))

      expect(await screen.findByRole('link', { name: /アプリA/ })).toBeInTheDocument()
      expect(screen.queryByText('処理中')).not.toBeInTheDocument()
    })

    it('解決結果が空配列の場合、該当なしメッセージを表示する', async () => {
      const { fetchFeatures, resolve } = deferredFetchFeatures()
      renderAppHeader({ fetchFeatures })

      await clickAppLauncherButton(false)
      await act(async () => resolve([]))

      expect(await screen.findByText('該当するアプリが見つかりませんでした。')).toBeInTheDocument()
    })

    it('失敗した場合エラーメッセージを表示し、パネルを開き直したときに再試行する', async () => {
      const first = deferredFetchFeatures()
      const { fetchFeatures } = first
      renderAppHeader({ fetchFeatures })

      await clickAppLauncherButton(false)
      await act(async () => first.reject())

      expect(await screen.findByText(/アプリ一覧の読み込みに失敗しました/)).toBeInTheDocument()

      // パネルを閉じるだけのクリックでは再試行しない
      const second = deferredFetchFeatures()
      fetchFeatures.mockImplementationOnce(second.fetchFeatures)
      await clickAppLauncherButton(true)

      expect(fetchFeatures).toHaveBeenCalledTimes(1)

      // 開き直したときに再試行される
      await clickAppLauncherButton(false)

      expect(fetchFeatures).toHaveBeenCalledTimes(2)
      expect(screen.getByText('処理中')).toBeInTheDocument()

      await act(async () => second.resolve([buildFeature('1', 'アプリA')]))
      expect(await screen.findByRole('link', { name: /アプリA/ })).toBeInTheDocument()
    })

    it('同一マウント中に開閉を繰り返してもfetchFeaturesは1回だけ呼ばれる（キャッシュ）', async () => {
      const { fetchFeatures, resolve } = deferredFetchFeatures()
      renderAppHeader({ fetchFeatures })

      await clickAppLauncherButton(false)
      await act(async () => resolve([buildFeature('1', 'アプリA')]))
      await screen.findByRole('link', { name: /アプリA/ })

      // 閉じて再度開く
      await clickAppLauncherButton(true)
      await clickAppLauncherButton(false)

      expect(fetchFeatures).toHaveBeenCalledTimes(1)
      expect(screen.getByRole('link', { name: /アプリA/ })).toBeInTheDocument()
    })

    it('Desktop・Mobileのどちらから開いてもfetchFeaturesの呼び出しは1回だけ', async () => {
      const { fetchFeatures, resolve } = deferredFetchFeatures()
      const user = userEvent.setup()
      renderAppHeader({ fetchFeatures })

      // Desktop側の「アプリ」を開く
      await clickAppLauncherButton(false)
      expect(fetchFeatures).toHaveBeenCalledTimes(1)

      // Mobile側のハンバーガーメニューから「アプリ一覧」を開く
      await user.click(screen.getByRole('button', { name: 'メニューを開く' }))
      await user.click(screen.getByRole('button', { name: 'アプリ一覧' }))

      expect(fetchFeatures).toHaveBeenCalledTimes(1)

      await act(async () => resolve([buildFeature('1', 'アプリA')]))

      const links = await screen.findAllByRole('link', { name: /アプリA/ })
      // Desktop・Mobile 両方のパネルに同じ結果が反映される
      expect(links.length).toBeGreaterThanOrEqual(1)
    })

    it('Mobile側から先に開いた場合もfetchFeaturesが呼ばれ、取得結果が表示される', async () => {
      const { fetchFeatures, resolve } = deferredFetchFeatures()
      const user = userEvent.setup()
      renderAppHeader({ fetchFeatures })

      // Mobile側のハンバーガーメニューから「アプリ一覧」を開く
      await user.click(screen.getByRole('button', { name: 'メニューを開く' }))
      await user.click(screen.getByRole('button', { name: 'アプリ一覧' }))

      expect(fetchFeatures).toHaveBeenCalledTimes(1)
      expect(screen.getByText('処理中')).toBeInTheDocument()

      await act(async () => resolve([buildFeature('1', 'アプリA')]))

      // Desktop の Dropdown は閉じたままなので、Mobile のパネルにのみ表示される
      expect(await screen.findByRole('link', { name: /アプリA/ })).toBeInTheDocument()

      // その後Desktop側を開いても再取得しない
      await clickAppLauncherButton(false)

      expect(fetchFeatures).toHaveBeenCalledTimes(1)
    })
  })

  describe('EnvironmentProviderによる表示の固定', () => {
    type Environment = ComponentPropsWithRef<typeof EnvironmentProvider>['environment']

    const buildElement = (environment: Environment) => (
      <IntlProvider locale="ja">
        <EnvironmentProvider environment={environment}>
          <AppHeader {...DEFAULT_PROPS}>
            <span>ヘッダーの子要素</span>
          </AppHeader>
        </EnvironmentProvider>
      </IntlProvider>
    )

    const queryDesktopNavigation = () => screen.queryByRole('link', { name: 'ナビゲーション1' })
    const queryMobileMenuButton = () => screen.queryByRole('button', { name: 'メニューを開く' })

    it('mobileが明示されていない場合、両方のヘッダーが描画される', () => {
      render(buildElement(undefined))

      expect(queryDesktopNavigation()).toBeInTheDocument()
      expect(queryMobileMenuButton()).toBeInTheDocument()
      expect(screen.getAllByText('ヘッダーの子要素')).toHaveLength(1)
    })

    it('mobileにtrueを明示した場合、モバイル用のヘッダーだけが描画される', () => {
      const { container } = render(buildElement({ mobile: true }))

      expect(queryDesktopNavigation()).not.toBeInTheDocument()
      expect(queryMobileMenuButton()).toBeInTheDocument()
      expect(screen.getAllByText('ヘッダーの子要素')).toHaveLength(1)
      expect(container.innerHTML).not.toContain('narrow:')
    })

    it('mobileにfalseを明示した場合、デスクトップ用のヘッダーだけが描画される', () => {
      const { container } = render(buildElement({ mobile: false }))

      expect(queryDesktopNavigation()).toBeInTheDocument()
      expect(queryMobileMenuButton()).not.toBeInTheDocument()
      expect(screen.getAllByText('ヘッダーの子要素')).toHaveLength(1)
      expect(container.innerHTML).not.toContain('narrow:')
    })

    it('外側のEnvironmentProviderで明示した値を継承し、undefinedで打ち消せる', () => {
      const { rerender } = render(
        <EnvironmentProvider environment={{ mobile: true }}>
          {buildElement(undefined)}
        </EnvironmentProvider>,
      )

      expect(queryDesktopNavigation()).not.toBeInTheDocument()

      rerender(
        <EnvironmentProvider environment={{ mobile: true }}>
          {buildElement({ mobile: undefined })}
        </EnvironmentProvider>,
      )

      expect(queryDesktopNavigation()).toBeInTheDocument()
      expect(queryMobileMenuButton()).toBeInTheDocument()
    })

    it('SSRの時点で、明示した値に応じたヘッダーだけが出力される', () => {
      const html = renderToString(buildElement({ mobile: true }))

      expect(html).toContain('メニューを開く')
      expect(html).toContain('ヘッダーの子要素')
      expect(html).not.toContain('ナビゲーション1')
    })
  })

  describe('navigationsが無い場合', () => {
    it('mobileのメニューボタン自体が表示されない', () => {
      renderAppHeader({ navigations: undefined, features: [buildFeature('1', 'アプリA')] })

      expect(screen.queryByRole('button', { name: 'メニューを開く' })).not.toBeInTheDocument()
    })
  })
})
