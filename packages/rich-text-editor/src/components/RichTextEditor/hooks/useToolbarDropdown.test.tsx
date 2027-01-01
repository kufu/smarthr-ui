import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { type DropdownAnchor, useToolbarDropdown } from './useToolbarDropdown'

import type { FC } from 'react'

type HarnessProps = {
  /** ツールバー内の段をスクロールコンテナにするか */
  scrollableRow?: boolean
  /** ツールバーの外側にスクロールコンテナを置くか（Dialog の本文などを模したもの） */
  scrollableOutside?: boolean
  avoidTrigger?: boolean
  anchor?: DropdownAnchor
}

// スクロールコンテナの判定は getComputedStyle を見るため、jsdom でも効くインラインスタイルで作る
// （Tailwind のクラスは jsdom に CSS が読み込まれず overflow が visible のままになる）
const Harness: FC<HarnessProps> = ({
  scrollableRow = true,
  scrollableOutside = false,
  avoidTrigger = false,
  anchor,
}) => {
  const { isOpen, setIsOpen, openFrom, triggerRef, renderDropdown } = useToolbarDropdown({
    avoidTrigger,
  })

  const toolbar = (
    <div role="toolbar" aria-label="書式設定" aria-orientation="horizontal">
      <div style={scrollableRow ? { overflowX: 'auto' } : undefined} data-testid="row">
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          開く
        </button>
      </div>
    </div>
  )

  return (
    <div style={scrollableOutside ? { overflowY: 'auto' } : undefined} data-testid="outside">
      {toolbar}
      {anchor && (
        <button type="button" onClick={() => openFrom(anchor)}>
          キャレットから開く
        </button>
      )}
      {renderDropdown(
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- 実際のドロップダウン(ToolbarListboxDropdown)と同じ構造を再現するためのテスト用のマークアップ
        <div role="listbox">
          {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- 実際のドロップダウン(ToolbarListboxDropdown)と同じ構造を再現するためのテスト用のマークアップ */}
          <button role="option" type="button" aria-selected="false">
            項目
          </button>
        </div>,
      )}
    </div>
  )
}

const openDropdown = async (props: HarnessProps = {}) => {
  render(<Harness {...props} />)
  await userEvent.click(screen.getByRole('button', { name: '開く' }))
  expect(screen.getByRole('listbox')).toBeInTheDocument()
}

// jsdom はレイアウトしないため、座標の算出に使う値を差し替えてから開く
const openWithLayout = async ({
  trigger,
  contentWidth,
  viewportWidth,
  avoidTrigger,
}: {
  trigger: { left: number; right: number }
  contentWidth: number
  viewportWidth: number
  avoidTrigger?: boolean
}) => {
  Object.defineProperty(window, 'innerWidth', { value: viewportWidth, configurable: true })

  render(<Harness avoidTrigger={avoidTrigger} />)

  const triggerEl = screen.getByRole('button', { name: '開く' })

  triggerEl.getBoundingClientRect = () =>
    ({
      left: trigger.left,
      right: trigger.right,
      top: 0,
      bottom: 20,
      width: trigger.right - trigger.left,
      height: 20,
    }) as DOMRect

  Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
    value: contentWidth,
    configurable: true,
  })

  await userEvent.click(triggerEl)

  return screen.getByRole('listbox').parentElement!
}

// jsdom はレイアウトしないため scrollLeft への代入が反映されない。スクロール位置を差し替えた
// うえで scroll を発火し、実際にスクロールが起きた状態と同じ入力をハンドラへ与える
const scrollBy = (el: HTMLElement, offset: { left?: number; top?: number }) => {
  if (offset.left !== undefined) {
    Object.defineProperty(el, 'scrollLeft', { value: offset.left, configurable: true })
  }
  if (offset.top !== undefined) {
    Object.defineProperty(el, 'scrollTop', { value: offset.top, configurable: true })
  }
  fireEvent.scroll(el)
}

describe('useToolbarDropdown', () => {
  it('上へ反転して開いたあとに中身が伸びたら、トリガーに重ならないよう測り直す', async () => {
    const resizeCallbacks: Array<() => void> = []
    const OriginalResizeObserver = globalThis.ResizeObserver
    const originalInnerHeight = window.innerHeight
    globalThis.ResizeObserver = class {
      constructor(callback: () => void) {
        resizeCallbacks.push(callback)
      }

      observe() {}

      unobserve() {}

      disconnect() {}
    } as unknown as typeof ResizeObserver
    Object.defineProperty(window, 'innerHeight', { value: 500, configurable: true })

    try {
      render(<Harness />)
      const triggerEl = screen.getByRole('button', { name: '開く' })
      triggerEl.getBoundingClientRect = () =>
        ({ left: 0, right: 100, top: 400, bottom: 420, width: 100, height: 20 }) as DOMRect
      let contentHeight = 150
      vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(() => contentHeight)

      await userEvent.click(triggerEl)
      const content = screen.getByRole('listbox').parentElement!

      // トリガー上端(400) - GAP(2) - 高さ(150)
      expect(content.style.top).toBe('248px')

      contentHeight = 230
      act(() => resizeCallbacks.forEach((callback) => callback()))

      expect(content.style.top).toBe('168px')
    } finally {
      vi.restoreAllMocks()
      globalThis.ResizeObserver = OriginalResizeObserver
      Object.defineProperty(window, 'innerHeight', {
        value: originalInnerHeight,
        configurable: true,
      })
    }
  })

  it.each([
    { fits: true, display: '', maxHeight: '' },
    { fits: false, display: 'flex', maxHeight: '168px' },
  ])(
    '上下に収まるか($fits)で、外枠を高さの上限で中身を縮められる縦並びにするかが決まる',
    async ({ fits, display, maxHeight }) => {
      const originalInnerHeight = window.innerHeight
      Object.defineProperty(window, 'innerHeight', { value: 300, configurable: true })

      try {
        render(<Harness />)
        const triggerEl = screen.getByRole('button', { name: '開く' })
        triggerEl.getBoundingClientRect = () =>
          ({ left: 0, right: 100, top: 100, bottom: 120, width: 100, height: 20 }) as DOMRect
        vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(fits ? 100 : 400)

        await userEvent.click(triggerEl)
        const content = screen.getByRole('listbox').parentElement!

        expect(content.style.display).toBe(display)
        expect(content.style.flexDirection).toBe(display ? 'column' : '')
        // 下の余白: 300 - 120 - GAP(2) - VIEWPORT_PADDING
        expect(content.style.maxHeight).toBe(maxHeight)
      } finally {
        vi.restoreAllMocks()
        Object.defineProperty(window, 'innerHeight', {
          value: originalInnerHeight,
          configurable: true,
        })
      }
    },
  )

  it('高さの上限で縮んだあとに測り直しても、上限を外さない', async () => {
    const resizeCallbacks: Array<() => void> = []
    const OriginalResizeObserver = globalThis.ResizeObserver
    const originalInnerHeight = window.innerHeight
    globalThis.ResizeObserver = class {
      constructor(callback: () => void) {
        resizeCallbacks.push(callback)
      }

      observe() {}

      unobserve() {}

      disconnect() {}
    } as unknown as typeof ResizeObserver
    Object.defineProperty(window, 'innerHeight', { value: 300, configurable: true })

    try {
      render(<Harness />)
      const triggerEl = screen.getByRole('button', { name: '開く' })
      triggerEl.getBoundingClientRect = () =>
        ({ left: 0, right: 100, top: 100, bottom: 120, width: 100, height: 20 }) as DOMRect
      // 上限が付いている間は外枠の高さまで縮む中身を模す
      vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function (
        this: HTMLElement,
      ) {
        return this.style.maxHeight ? parseFloat(this.style.maxHeight) : 400
      })

      await userEvent.click(triggerEl)
      const content = screen.getByRole('listbox').parentElement!

      expect(content.style.maxHeight).toBe('168px')

      act(() => resizeCallbacks.forEach((callback) => callback()))

      expect(content.style.maxHeight).toBe('168px')
      expect(content.style.display).toBe('flex')
    } finally {
      vi.restoreAllMocks()
      globalThis.ResizeObserver = OriginalResizeObserver
      Object.defineProperty(window, 'innerHeight', {
        value: originalInnerHeight,
        configurable: true,
      })
    }
  })

  describe('外枠の見た目', () => {
    const originalInnerHeight = window.innerHeight

    afterEach(() => {
      vi.restoreAllMocks()
      Object.defineProperty(window, 'innerHeight', {
        value: originalInnerHeight,
        configurable: true,
      })
    })

    const openWithContentHeight = async (contentHeight: number) => {
      Object.defineProperty(window, 'innerHeight', { value: 300, configurable: true })
      render(<Harness />)
      const triggerEl = screen.getByRole('button', { name: '開く' })
      triggerEl.getBoundingClientRect = () =>
        ({ left: 0, right: 100, top: 100, bottom: 120, width: 100, height: 20 }) as DOMRect
      vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(contentHeight)
      await userEvent.click(triggerEl)

      return screen.getByRole('listbox').parentElement!
    }

    it.each([
      { fits: true, contentHeight: 100 },
      { fits: false, contentHeight: 400 },
    ])(
      '上下に収まるか($fits)に関わらず、外枠が枠線を持つPanelになる',
      async ({ fits, contentHeight }) => {
        const content = await openWithContentHeight(contentHeight)

        expect(content.style.maxHeight === '').toBe(fits)
        // HINT: 角丸・背景・影は smarthr-ui の Panel が持つ。枠線はPanelに無いため、このフックで指定している
        expect(content).toHaveClass('smarthr-ui-Panel')
        expect(content).toHaveClass('shr-rte-border-shorthand')
      },
    )
  })

  it('ウィンドウのリサイズで位置を測り直す', async () => {
    const content = await openWithLayout({
      trigger: { left: 100, right: 300 },
      contentWidth: 270,
      viewportWidth: 1000,
    })
    const triggerEl = screen.getByRole('button', { name: '開く' })

    triggerEl.getBoundingClientRect = () =>
      ({ left: 200, right: 400, top: 0, bottom: 20, width: 200, height: 20 }) as DOMRect
    act(() => {
      window.dispatchEvent(new Event('resize'))
    })

    expect(content.style.left).toBe('200px')
  })

  it('スクロールでは位置を測り直さない', async () => {
    const content = await openWithLayout({
      trigger: { left: 100, right: 300 },
      contentWidth: 270,
      viewportWidth: 1000,
    })
    const triggerEl = screen.getByRole('button', { name: '開く' })

    triggerEl.getBoundingClientRect = () =>
      ({ left: 200, right: 400, top: 0, bottom: 20, width: 200, height: 20 }) as DOMRect
    act(() => {
      window.dispatchEvent(new Event('scroll'))
    })

    expect(content.style.left).toBe('100px')
  })

  describe('avoidTrigger', () => {
    it('既定ではトリガーの左端に揃える', async () => {
      const content = await openWithLayout({
        trigger: { left: 100, right: 300 },
        contentWidth: 270,
        viewportWidth: 1000,
      })

      expect(content.style.left).toBe('100px')
    })

    it('トリガーの右隣へ置く', async () => {
      const content = await openWithLayout({
        trigger: { left: 100, right: 300 },
        contentWidth: 270,
        viewportWidth: 1000,
        avoidTrigger: true,
      })

      // 右端(300) + GAP(2)
      expect(content.style.left).toBe('302px')
    })

    it('右に入らなければ左隣へ置く', async () => {
      const content = await openWithLayout({
        trigger: { left: 500, right: 700 },
        contentWidth: 270,
        viewportWidth: 800,
        avoidTrigger: true,
      })

      // 左端(500) - GAP(2) - 幅(270)
      expect(content.style.left).toBe('228px')
    })

    it('左右どちらにも入らなければ既定の左端揃えへ戻す', async () => {
      const content = await openWithLayout({
        trigger: { left: 100, right: 300 },
        contentWidth: 270,
        viewportWidth: 420,
        avoidTrigger: true,
      })

      expect(content.style.left).toBe('100px')
    })
  })

  describe('クリックで閉じる', () => {
    it('外側で mousedown すると閉じる', async () => {
      await openDropdown()

      fireEvent.mouseDown(screen.getByTestId('outside'))

      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })

    it('ドロップダウンの中をクリックしても閉じない', async () => {
      await openDropdown()

      await userEvent.click(screen.getByRole('option'))

      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })
  })

  it('トリガーを内包する段がスクロールしたらドロップダウンを閉じる', async () => {
    await openDropdown()

    // 座標は開いた時点で1度だけ算出するため、閉じないとトリガーから離れた位置に取り残される
    scrollBy(screen.getByTestId('row'), { left: 250 })

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: '開く' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('ツールバーの外側にあるスクロールコンテナのスクロールでは閉じない', async () => {
    // 段自体はスクロールせず、ツールバーの外側だけがスクロールコンテナという構成。
    // Dialog の本文（DialogBody の Scroller）や DraggableArea に置いた場合がこれに当たる。
    // 祖先を無制限に遡ると購読先が利用者側のツリー次第になり、デスクトップでも
    // ダイアログ本文のスクロールで閉じてしまう（入力欄を持つものは入力中の値まで失う）
    await openDropdown({ scrollableRow: false, scrollableOutside: true })

    scrollBy(screen.getByTestId('outside'), { top: 250 })

    expect(screen.getByRole('listbox')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '開く' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('外側にスクロールコンテナがあっても、段のスクロールでは閉じる', async () => {
    // 境界を入れたことで段の購読まで止まっていないことを、外側と段の両方がスクロール
    // コンテナである構成で確かめる
    await openDropdown({ scrollableRow: true, scrollableOutside: true })

    scrollBy(screen.getByTestId('row'), { left: 250 })

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('スクロール位置が開いた時点から動いていなければ閉じない', async () => {
    await openDropdown()

    // トリガーへの focus() が起こす scroll-into-view は購読開始より後に届きうる。
    // これで閉じてしまうと、開いた直後に勝手に閉じる
    fireEvent.scroll(screen.getByTestId('row'))

    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('スクロールコンテナがどこにも無ければスクロールで閉じない', async () => {
    await openDropdown({ scrollableRow: false })

    // ページスクロールで座標が追従しないのはこのhookの全利用者に共通の既存挙動であり、
    // この修正の対象外
    fireEvent.scroll(document)
    fireEvent.scroll(screen.getByTestId('row'))

    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('フォーカスがドロップダウン内にあるときはスクロールで閉じたあとトリガーへ戻す', async () => {
    await openDropdown()

    screen.getByRole('option').focus()

    scrollBy(screen.getByTestId('row'), { left: 250 })

    expect(screen.getByRole('button', { name: '開く' })).toHaveFocus()
  })

  describe('openFrom', () => {
    const ANCHOR_RECT = { left: 400, right: 401, top: 200, bottom: 220 }
    const anchor: DropdownAnchor = { getAnchorRect: () => ANCHOR_RECT, returnFocus: () => {} }

    beforeEach(() => {
      Object.defineProperty(window, 'innerWidth', { value: 1000, configurable: true })
    })

    const stubTriggerRect = () => {
      screen.getByRole('button', { name: '開く' }).getBoundingClientRect = () =>
        ({ left: 100, right: 300, top: 0, bottom: 20, width: 200, height: 20 }) as DOMRect
    }

    it('渡した矩形の下に置く', async () => {
      render(<Harness anchor={anchor} />)
      stubTriggerRect()

      await userEvent.click(screen.getByRole('button', { name: 'キャレットから開く' }))
      const content = screen.getByRole('listbox').parentElement!

      expect(content.style.top).toBe('222px')
      expect(content.style.left).toBe('400px')
    })

    it('閉じたあとにトリガーから開き直すと、トリガーの下に置く', async () => {
      const user = userEvent.setup()
      render(<Harness anchor={anchor} />)
      stubTriggerRect()

      await user.click(screen.getByRole('button', { name: 'キャレットから開く' }))
      await user.keyboard('{Escape}')
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()

      await user.click(screen.getByRole('button', { name: '開く' }))
      const content = screen.getByRole('listbox').parentElement!

      expect(content.style.top).toBe('22px')
      expect(content.style.left).toBe('100px')
    })

    it('外側がスクロールすると、渡した矩形に合わせて置き直す', async () => {
      let rect = ANCHOR_RECT
      render(<Harness anchor={{ getAnchorRect: () => rect, returnFocus: () => {} }} />)
      await userEvent.click(screen.getByRole('button', { name: 'キャレットから開く' }))
      const content = screen.getByRole('listbox').parentElement!

      rect = { ...ANCHOR_RECT, top: 100, bottom: 120 }
      fireEvent.scroll(screen.getByTestId('outside'))

      expect(content.style.top).toBe('122px')
    })

    it('中身自身のスクロールでは置き直さない', async () => {
      let rect = ANCHOR_RECT
      render(<Harness anchor={{ getAnchorRect: () => rect, returnFocus: () => {} }} />)
      await userEvent.click(screen.getByRole('button', { name: 'キャレットから開く' }))
      const content = screen.getByRole('listbox').parentElement!

      rect = { ...ANCHOR_RECT, top: 100, bottom: 120 }
      fireEvent.scroll(screen.getByRole('listbox'))

      expect(content.style.top).toBe('222px')
    })

    it('トリガーを内包する段がスクロールしても閉じない', async () => {
      render(<Harness anchor={anchor} />)

      await userEvent.click(screen.getByRole('button', { name: 'キャレットから開く' }))
      scrollBy(screen.getByTestId('row'), { left: 250 })

      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })
  })

  it('フォーカスがドロップダウン外にあるときはスクロールで閉じてもフォーカスを奪わない', async () => {
    await openDropdown()

    // 指でスクロールしただけの場面。ここでトリガーへ focus() するとスクロール位置が
    // 引き戻され、スクロール操作と喧嘩する
    ;(document.activeElement as HTMLElement | null)?.blur()

    scrollBy(screen.getByTestId('row'), { left: 250 })

    expect(screen.getByRole('button', { name: '開く' })).not.toHaveFocus()
  })
})

const FormHarness: FC = () => {
  const { isOpen, setIsOpen, openFrom, restoreFocus, triggerRef, renderDropdown } =
    useToolbarDropdown()

  return (
    <>
      <input name="body" aria-label="本文" />
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        開く
      </button>
      <button
        type="button"
        onClick={() =>
          openFrom({
            getAnchorRect: () => ({ left: 0, right: 0, top: 0, bottom: 0 }),
            returnFocus: () => screen.getByRole('textbox', { name: '本文' }).focus(),
          })
        }
      >
        キャレットから開く
      </button>
      {renderDropdown(
        <form
          aria-label="フォーム"
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setIsOpen(false)
              restoreFocus()
            }
          }}
        >
          <strong>見出し</strong>
          <input name="first" aria-label="先頭" />
          <input name="middle" aria-label="中間" />
          <button type="button" disabled>
            無効
          </button>
          <button type="submit">送信</button>
          <button type="button" tabIndex={-1}>
            対象外
          </button>
        </form>,
      )}
      <button type="button">ページの後続</button>
    </>
  )
}

describe('ドロップダウンの両端の Tab', () => {
  const open = async () => {
    const user = userEvent.setup()
    render(<FormHarness />)
    await user.click(screen.getByRole('button', { name: '開く' }))

    return user
  }

  it('末尾から Tab で閉じてトリガーへ戻る', async () => {
    const user = await open()
    screen.getByRole('button', { name: '送信' }).focus()

    await user.tab()

    expect(screen.getByRole('button', { name: '開く' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('button', { name: '開く' })).toHaveFocus()
  })

  it('先頭から Shift+Tab で閉じてトリガーへ戻る', async () => {
    const user = await open()
    screen.getByRole('textbox', { name: '先頭' }).focus()

    await user.tab({ shift: true })

    expect(screen.getByRole('button', { name: '開く' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('button', { name: '開く' })).toHaveFocus()
  })

  it('IME の変換中の Tab では閉じない', async () => {
    await open()
    const first = screen.getByRole('textbox', { name: '先頭' })
    first.focus()

    // macOS の日本語入力は変換候補の移動に Shift+Tab を使う
    fireEvent.keyDown(first, { key: 'Tab', shiftKey: true, isComposing: true })

    expect(screen.getByRole('button', { name: '開く' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('途中の Tab では閉じない', async () => {
    const user = await open()
    screen.getByRole('textbox', { name: '先頭' }).focus()

    await user.tab()

    expect(screen.getByRole('textbox', { name: '中間' })).toHaveFocus()
    expect(screen.getByRole('button', { name: '開く' })).toHaveAttribute('aria-expanded', 'true')
  })
})

describe('ドロップダウンの余白のクリック', () => {
  const open = async () => {
    const user = userEvent.setup()
    render(<FormHarness />)
    await user.click(screen.getByRole('button', { name: '開く' }))
    screen.getByRole('textbox', { name: '先頭' }).focus()

    return user
  }

  it('フォーカスできない要素をクリックしても、フォーカスは中に残る', async () => {
    const user = await open()

    await user.click(screen.getByText('見出し'))

    expect(screen.getByRole('textbox', { name: '先頭' })).toHaveFocus()
  })

  it('余白をクリックしたあとの Tab は中の次の要素へ進む', async () => {
    const user = await open()

    await user.click(screen.getByRole('form'))
    await user.tab()

    expect(screen.getByRole('textbox', { name: '中間' })).toHaveFocus()
    expect(screen.getByRole('button', { name: '開く' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('余白をクリックしたあとの Escape は中身の処理で閉じる', async () => {
    const user = await open()

    await user.click(screen.getByRole('form'))
    await user.keyboard('{Escape}')

    expect(screen.getByRole('button', { name: '開く' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('button', { name: '開く' })).toHaveFocus()
  })

  it('入力欄の mousedown は妨げない', async () => {
    await open()

    const middle = screen.getByRole('textbox', { name: '中間' })

    expect(fireEvent.mouseDown(middle)).toBe(true)
  })

  it('左ボタン以外の mousedown は止めない', async () => {
    await open()

    expect(fireEvent.mouseDown(screen.getByRole('form'), { button: 1 })).toBe(true)
  })

  it('ドロップダウンより外側の祖先がフォーカスできても、余白の mousedown は止める', async () => {
    await open()

    document.body.setAttribute('tabindex', '-1')

    try {
      expect(fireEvent.mouseDown(screen.getByRole('form'))).toBe(false)
    } finally {
      document.body.removeAttribute('tabindex')
    }
  })

  it('スクロールできる要素の mousedown は、スクロールバーの操作を妨げないよう止めない', async () => {
    await open()

    const form = screen.getByRole('form')

    form.style.overflowY = 'auto'
    Object.defineProperty(form, 'scrollHeight', { value: 300, configurable: true })
    Object.defineProperty(form, 'clientHeight', { value: 100, configurable: true })

    expect(fireEvent.mouseDown(form)).toBe(true)
  })

  it('スクロールの設定があっても、あふれていなければ止める', async () => {
    await open()

    const form = screen.getByRole('form')

    form.style.overflowY = 'auto'

    expect(fireEvent.mouseDown(form)).toBe(false)
  })
})

describe('マウスで開いてフォーカスがトリガーに残っている場合', () => {
  const open = async () => {
    const user = userEvent.setup()
    render(<FormHarness />)
    await user.click(screen.getByRole('button', { name: '開く' }))
    expect(screen.getByRole('button', { name: '開く' })).toHaveFocus()

    return user
  }

  it('余白の mousedown は、押した位置が次の Tab の起点になるよう止めない', async () => {
    await open()

    expect(fireEvent.mouseDown(screen.getByRole('form'))).toBe(true)
  })

  it('余白を押してフォーカスが外れたあとの Escape は、閉じてトリガーへ戻す', async () => {
    const user = await open()

    await user.click(screen.getByRole('form'))
    expect(document.body).toHaveFocus()

    await user.keyboard('{Escape}')

    expect(screen.getByRole('button', { name: '開く' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('button', { name: '開く' })).toHaveFocus()
  })
})

describe('openFrom で開いたときのフォーカスの戻り先', () => {
  const open = async () => {
    const user = userEvent.setup()
    render(<FormHarness />)
    await user.click(screen.getByRole('button', { name: 'キャレットから開く' }))
    expect(screen.getByRole('form')).toBeInTheDocument()

    return user
  }

  it('末尾から Tab で閉じて、トリガーではなく渡した戻り先へ戻る', async () => {
    const user = await open()
    screen.getByRole('button', { name: '送信' }).focus()

    await user.tab()

    expect(screen.queryByRole('form')).not.toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: '本文' })).toHaveFocus()
  })

  it('中身の Escape で閉じて、渡した戻り先へ戻る', async () => {
    const user = await open()
    screen.getByRole('textbox', { name: '先頭' }).focus()

    await user.keyboard('{Escape}')

    expect(screen.queryByRole('form')).not.toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: '本文' })).toHaveFocus()
  })

  it('フォーカスが外れたあとの Escape は、閉じて渡した戻り先へ戻る', async () => {
    const user = await open()

    await user.click(screen.getByRole('form'))
    expect(document.body).toHaveFocus()

    await user.keyboard('{Escape}')

    expect(screen.queryByRole('form')).not.toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: '本文' })).toHaveFocus()
  })
})
