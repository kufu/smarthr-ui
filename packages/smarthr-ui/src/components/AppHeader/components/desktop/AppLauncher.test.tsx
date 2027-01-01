import { act, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'

import { IntlProvider } from '../../../../intl'

import { AppLauncher } from './AppLauncher'

import type { Launcher } from '../../types'
import type { AppLauncherFeatures } from '../common/AppLauncherFeatures'
import type { ComponentPropsWithoutRef } from 'react'

// HINT: アプリ一覧が各レンダーで受け取ったfeaturesを記録する。表示自体は実物のコンポーネントで行う
const renderedFeatureNames = vi.fn<(names: string[]) => void>()

vi.mock('../common/AppLauncherFeatures', async (importOriginal) => {
  const { AppLauncherFeatures: Actual } = await importOriginal<{
    AppLauncherFeatures: typeof AppLauncherFeatures
  }>()

  return {
    AppLauncherFeatures: (props: ComponentPropsWithoutRef<typeof Actual>) => {
      renderedFeatureNames(props.features.map(({ name }) => name))

      return <Actual {...props} />
    },
  }
})

describe('AppLauncher', () => {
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
    renderedFeatureNames.mockClear()
  })

  const buildFeature = (id: string, name: string): Launcher['feature'] => ({
    id,
    name,
    url: `https://example.com/${id}`,
    favorite: true,
  })

  const renderAppLauncher = () =>
    render(
      <IntlProvider locale="ja">
        <AppLauncher features={[buildFeature('1', 'アプリA'), buildFeature('2', 'アプリB')]} />
      </IntlProvider>,
    )

  const searchInput = () => screen.getByRole('textbox')

  it('検索欄に入力するとクリアボタンが表示されること', async () => {
    const user = userEvent.setup()
    renderAppLauncher()

    expect(screen.queryByRole('button', { name: 'クリア' })).not.toBeInTheDocument()

    await user.type(searchInput(), 'アプリA')

    expect(searchInput()).toHaveValue('アプリA')
    expect(screen.getByRole('button', { name: 'クリア' })).toBeInTheDocument()
  })

  it('クリアボタンを押下すると検索欄にフォーカスが戻り、入力値がクリアされること', async () => {
    const user = userEvent.setup()
    renderAppLauncher()

    await user.type(searchInput(), 'アプリA')
    await user.click(screen.getByRole('button', { name: 'クリア' }))

    expect(searchInput()).toHaveFocus()

    await act(async () => {
      await new Promise(requestAnimationFrame)
    })

    expect(searchInput()).toHaveValue('')
    expect(screen.queryByRole('button', { name: 'クリア' })).not.toBeInTheDocument()
  })

  it('ブラウザ翻訳で「検索結果」見出しが置換されても、検索解除後クラッシュしないこと', async () => {
    const user = userEvent.setup()
    renderAppLauncher()

    await user.type(searchInput(), 'アプリA')

    const heading = screen.getByText('検索結果')
    const translated = document.createElement('font')
    translated.textContent = 'Search Results'
    heading.replaceChild(translated, heading.childNodes[0])

    await user.clear(searchInput())

    expect(searchInput()).toHaveValue('')
  })

  it('ブラウザ翻訳で通常時の見出しが置換されても、検索開始・解除でクラッシュしないこと', async () => {
    const user = userEvent.setup()
    renderAppLauncher()

    const heading = screen.getByRole('heading', { name: 'よく使うアプリ' })
    const translated = document.createElement('font')
    translated.textContent = 'Favorite Apps'
    heading.replaceChild(translated, heading.childNodes[0])

    await user.type(searchInput(), 'アプリA')

    expect(screen.getByRole('heading', { name: '検索結果' })).toBeInTheDocument()

    await user.clear(searchInput())

    expect(screen.getByRole('heading', { name: 'よく使うアプリ' })).toBeInTheDocument()
  })

  describe('アプリ一覧の絞り込み・並び替え', () => {
    const FEATURES: Array<Launcher['feature']> = [
      { id: '1', name: 'カタカナ', url: 'https://example.com/1', favorite: true, position: 2 },
      { id: '2', name: 'Beta', url: 'https://example.com/2', favorite: false },
      { id: '3', name: 'alpha', url: 'https://example.com/3', favorite: true, position: 1 },
      { id: '4', name: 'ひらがな', url: 'https://example.com/4', favorite: true },
    ]

    const renderWithFeatures = (features: Array<Launcher['feature']>) => {
      const ui = (f: Array<Launcher['feature']>) => (
        <IntlProvider locale="ja">
          <AppLauncher features={f} />
        </IntlProvider>
      )
      const result = render(ui(features))

      return {
        rerenderWithFeatures: (f: Array<Launcher['feature']>) => result.rerender(ui(f)),
      }
    }

    const featureNames = () =>
      screen
        .queryAllByRole('link')
        .filter((link) => link.getAttribute('href')?.startsWith('https://example.com/'))
        .map((link) => link.textContent)

    const selectSortType = async (user: ReturnType<typeof userEvent.setup>, name: string) => {
      await user.click(screen.getByRole('button', { name: '表示順' }))
      await user.click(screen.getByRole('option', { name: new RegExp(name) }))
      // HINT: 選択後、setTimeout経由でDropdownを閉じる処理が行われるため待つ
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0))
      })
    }

    it('初期表示では、よく使うアプリのみがpositionの昇順(未設定は末尾)で表示されること', () => {
      renderWithFeatures(FEATURES)

      expect(featureNames()).toEqual(['alpha', 'カタカナ', 'ひらがな'])
    })

    it('「すべてのアプリ」に切り替えると、渡した順ですべて表示され、戻すと元の表示になること', async () => {
      const user = userEvent.setup()
      renderWithFeatures(FEATURES)

      await user.click(screen.getByRole('button', { name: 'すべてのアプリ' }))

      expect(featureNames()).toEqual(['カタカナ', 'Beta', 'alpha', 'ひらがな'])

      await user.click(screen.getByRole('button', { name: 'よく使うアプリ' }))

      expect(featureNames()).toEqual(['alpha', 'カタカナ', 'ひらがな'])
    })

    it('表示順を変更すると、アプリ名の昇順・降順で並び替えられること', async () => {
      const user = userEvent.setup()
      renderWithFeatures(FEATURES)
      const sorted = FEATURES.map(({ name }) => name).sort((a, b) => a.localeCompare(b))

      await user.click(screen.getByRole('button', { name: 'すべてのアプリ' }))
      await selectSortType(user, 'アプリ名の昇順')

      expect(featureNames()).toEqual(sorted)

      await selectSortType(user, 'アプリ名の降順')

      expect(featureNames()).toEqual([...sorted].reverse())

      await selectSortType(user, 'デフォルト')

      expect(featureNames()).toEqual(['カタカナ', 'Beta', 'alpha', 'ひらがな'])
    })

    it('検索すると、よく使うアプリかどうかに関わらず、大文字小文字・ひらがなカタカナを区別せず絞り込まれること', async () => {
      const user = userEvent.setup()
      renderWithFeatures(FEATURES)

      await user.type(searchInput(), 'BETA')

      expect(featureNames()).toEqual(['Beta'])

      await user.clear(searchInput())
      await user.type(searchInput(), 'かたかな')

      expect(featureNames()).toEqual(['カタカナ'])

      await user.clear(searchInput())
      await user.type(searchInput(), 'A')

      expect(featureNames()).toEqual(['Beta', 'alpha'])

      await user.clear(searchInput())
      await user.type(searchInput(), '該当なし')

      expect(featureNames()).toEqual([])
      expect(screen.getByText('該当するアプリが見つかりませんでした。')).toBeInTheDocument()

      await user.clear(searchInput())

      expect(featureNames()).toEqual(['alpha', 'カタカナ', 'ひらがな'])
    })

    it('検索中に表示順を変更すると、検索結果が並び替えられること', async () => {
      const user = userEvent.setup()
      renderWithFeatures(FEATURES)

      await user.type(searchInput(), 'a')
      await selectSortType(user, 'アプリ名の昇順')

      expect(featureNames()).toEqual(['alpha', 'Beta'])
    })

    it('featuresが変わると、表示中の条件のまま新しいfeaturesが表示されること', async () => {
      const user = userEvent.setup()
      const { rerenderWithFeatures } = renderWithFeatures(FEATURES)

      rerenderWithFeatures([
        ...FEATURES,
        { id: '5', name: 'first', url: 'https://example.com/5', favorite: true, position: 0 },
      ])

      expect(featureNames()).toEqual(['first', 'alpha', 'カタカナ', 'ひらがな'])

      await user.type(searchInput(), 'f')
      rerenderWithFeatures([FEATURES[0], FEATURES[1]])

      expect(featureNames()).toEqual([])

      rerenderWithFeatures([
        { id: '6', name: 'foo', url: 'https://example.com/6', favorite: false },
        { id: '5', name: 'first', url: 'https://example.com/5', favorite: true },
      ])

      expect(featureNames()).toEqual(['foo', 'first'])
    })

    it('featuresや表示条件が変わった際、変更前の条件によるアプリ一覧が描画されないこと', async () => {
      const user = userEvent.setup()
      const { rerenderWithFeatures } = renderWithFeatures(FEATURES)

      expect(renderedFeatureNames.mock.calls).toEqual([[['alpha', 'カタカナ', 'ひらがな']]])

      renderedFeatureNames.mockClear()
      rerenderWithFeatures([FEATURES[2], FEATURES[1]])

      expect(renderedFeatureNames.mock.calls).toEqual([[['alpha']]])

      renderedFeatureNames.mockClear()
      await user.click(screen.getByRole('button', { name: 'すべてのアプリ' }))

      expect(renderedFeatureNames.mock.calls).toEqual([[['alpha', 'Beta']]])
    })
  })
})
