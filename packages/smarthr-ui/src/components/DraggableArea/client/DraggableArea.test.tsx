import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type FC, useLayoutEffect, useState } from 'react'

import { IntlProvider } from '../../../intl'
import { Button } from '../../Button'

import { DraggableArea, ModelessDialog } from './DraggableArea'

const NO_SAFE_AREA_INSETS = { top: 0, right: 0, bottom: 0, left: 0 }

const getSafeAreaInsets = vi.hoisted(() => vi.fn(() => ({ top: 0, right: 0, bottom: 0, left: 0 })))

vi.mock('../../../hooks/client/useSafeAreaInsets', () => ({
  useSafeAreaInsets: () => getSafeAreaInsets,
}))

describe('DraggableArea', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const AreaTemplate: FC = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    return (
      <IntlProvider locale="ja">
        <Button onClick={() => setIsOpen(true)}>DraggableArea</Button>
        <DraggableArea isOpen={isOpen} onClickClose={() => setIsOpen(false)} heading="座標指定表示">
          <p>エリアの中身</p>
        </DraggableArea>
      </IntlProvider>
    )
  }
  it('エリアが開閉できること', async () => {
    render(<AreaTemplate />)

    // トリガ押下でエリアが開くこと
    expect(screen.queryByRole('dialog', { name: 'DraggableArea' })).toBeNull()
    await userEvent.tab()
    await userEvent.keyboard('{enter}')
    expect(screen.getByRole('dialog', { name: '座標指定表示' })).toBeVisible()

    // 裏側をクリックしてもエリアが閉じないこと
    await userEvent.click(document.body)
    await waitFor(
      () => {
        expect(screen.getByRole('dialog', { name: '座標指定表示' })).toBeVisible()
      },
      { timeout: 1000 },
    )

    // 閉じるボタン押下でエリアが閉じること
    await act(async () => screen.getByRole('button', { name: '閉じる' }).click())
    await waitFor(
      () => {
        expect(screen.queryByRole('dialog', { name: '座標指定表示' })).toBeNull()
      },
      { timeout: 1000 },
    )
  })

  it('閉じるボタンのクリックでonClickCloseに実際のMouseEventが渡されること', async () => {
    const handleClickClose = vi.fn()
    render(
      <IntlProvider locale="ja">
        <DraggableArea isOpen onClickClose={handleClickClose} heading="座標指定表示">
          <p>エリアの中身</p>
        </DraggableArea>
      </IntlProvider>,
    )

    await userEvent.click(screen.getByRole('button', { name: '閉じる' }))

    expect(handleClickClose).toHaveBeenCalledTimes(1)
    expect(handleClickClose.mock.calls[0][0].nativeEvent).toBeInstanceOf(MouseEvent)
  })

  it('Escapeキー押下でonPressEscapeに実際のKeyboardEventが渡されること', async () => {
    const handlePressEscape = vi.fn()
    render(
      <IntlProvider locale="ja">
        <DraggableArea
          isOpen
          onClickClose={() => {}}
          onPressEscape={handlePressEscape}
          heading="座標指定表示"
        >
          <p>エリアの中身</p>
        </DraggableArea>
      </IntlProvider>,
    )

    await userEvent.keyboard('{Escape}')

    expect(handlePressEscape).toHaveBeenCalledTimes(1)
    const receivedEvent = handlePressEscape.mock.calls[0][0]
    expect(receivedEvent).toBeInstanceOf(KeyboardEvent)
    expect(receivedEvent.key).toBe('Escape')
  })

  it('初回マウント時にisOpenがtrueの場合も、正しく中央寄せされること', () => {
    // HINT: jsdomにはレイアウトが無いため、DOMに接続済みの要素にのみサイズを持たせてrectを返す。
    // portal containerがdocument.bodyへappendされる前に計測すると0が返り、中央寄せがずれる不具合の再現に使う
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: HTMLElement,
    ) {
      const size = this.isConnected ? { width: 200, height: 100 } : { width: 0, height: 0 }
      return { ...size, top: 0, left: 0, right: 0, bottom: 0, x: 0, y: 0, toJSON: () => {} }
    })

    render(
      <IntlProvider locale="ja">
        <DraggableArea isOpen onClickClose={() => {}} heading="初回マウント表示">
          <p>エリアの中身</p>
        </DraggableArea>
      </IntlProvider>,
    )

    const area = screen.getByRole('dialog', { name: '初回マウント表示' })

    expect(area.style.top).toBe(`${window.innerHeight / 2 - 50}px`)
    expect(area.style.left).toBe(`${window.innerWidth / 2 - 100}px`)
  })

  it('画面の上端より上へはドラッグできないこと', async () => {
    // HINT: jsdomにはレイアウトが無いため、style.topとドラッグ量から画面上の位置を算出して返す
    // ドラッグ量はreact-draggableがtransformのtranslateとして書き込む
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: HTMLElement,
    ) {
      const translateY = Number(
        this.style.transform.match(/translate\([^,]+,\s*(-?[\d.]+)px\)/)?.[1] ?? 0,
      )
      const top = (parseFloat(this.style.top) || 0) + translateY

      return {
        width: 0,
        height: 0,
        top,
        left: 0,
        right: 0,
        bottom: top,
        x: 0,
        y: 0,
        toJSON: () => {},
      }
    })

    const dragVertically = (deltaY: number) => {
      fireEvent.mouseDown(screen.getByRole('button', { name: 'エリアの位置' }), {
        clientX: 0,
        clientY: 500,
      })
      fireEvent.mouseMove(document, { clientX: 0, clientY: 500 + deltaY })
      fireEvent.mouseUp(document, { clientX: 0, clientY: 500 + deltaY })
    }

    // HINT: 初回描画時と開くときで異なるtopを渡す(位置を開くたびに算出する利用側を想定)
    const Template: FC = () => {
      const [isOpen, setIsOpen] = useState(false)
      const [top, setTop] = useState(32)

      return (
        <IntlProvider locale="ja">
          <Button
            onClick={() => {
              setTop(100)
              setIsOpen(true)
            }}
          >
            開く
          </Button>
          <DraggableArea
            isOpen={isOpen}
            top={top}
            left={100}
            onClickClose={() => setIsOpen(false)}
            heading="位置指定"
          >
            <p>エリアの中身</p>
          </DraggableArea>
        </IntlProvider>
      )
    }

    render(<Template />)

    await userEvent.click(screen.getByRole('button', { name: '開く' }))
    const area = screen.getByRole('dialog', { name: '位置指定' })
    expect(area.style.top).toBe('100px')

    // 下へ動かしたあとに上へ動かしても、画面の上端で止まること
    dragVertically(200)
    dragVertically(-500)
    expect(area.getBoundingClientRect().top).toBe(0)

    await act(async () => screen.getByRole('button', { name: '閉じる' }).click())
    await waitFor(
      () => {
        expect(screen.queryByRole('dialog', { name: '位置指定' })).toBeNull()
      },
      { timeout: 1000 },
    )

    // 開き直したあとも、画面の上端で止まること
    await userEvent.click(screen.getByRole('button', { name: '開く' }))
    dragVertically(-500)
    expect(screen.getByRole('dialog', { name: '位置指定' }).getBoundingClientRect().top).toBe(0)
  })

  test('エリアを閉じると、そのエリアを開いたボタンにフォーカスが戻る', async () => {
    const user = userEvent.setup()

    const Test: FC = () => {
      const [isOpen, setIsOpen] = useState(false)
      return (
        <IntlProvider locale="ja">
          <Button onClick={() => setIsOpen(true)}>開く</Button>
          <DraggableArea isOpen={isOpen} onClickClose={() => setIsOpen(false)} heading="エリア" />
        </IntlProvider>
      )
    }
    render(<Test />)

    await user.click(screen.getByRole('button', { name: '開く' }))
    expect(screen.getByRole('dialog', { name: 'エリア' })).toBeVisible()
    await user.click(screen.getByRole('button', { name: '閉じる' }))
    expect(screen.getByRole('button', { name: '開く' })).toHaveFocus()
  })

  test('エリアを開いてから、エリアの外で作業し、そのあと閉じると、最後にフォーカスされた要素にフォーカスが戻る', async () => {
    const user = userEvent.setup()

    const Test: FC = () => {
      const [isOpen, setIsOpen] = useState(false)
      return (
        <IntlProvider locale="ja">
          <Button onClick={() => setIsOpen(true)}>開く</Button>
          <Button>関係ないボタン</Button>
          <DraggableArea isOpen={isOpen} onClickClose={() => setIsOpen(false)} heading="エリア" />
        </IntlProvider>
      )
    }
    render(<Test />)

    await user.click(screen.getByRole('button', { name: '開く' }))
    expect(screen.getByRole('dialog', { name: 'エリア' })).toBeVisible()
    await user.click(screen.getByRole('button', { name: '関係ないボタン' }))
    await user.click(screen.getByRole('button', { name: '閉じる' }))
    expect(screen.getByRole('button', { name: '関係ないボタン' })).toHaveFocus()
  })

  describe('safe area がある場合', () => {
    beforeEach(() => {
      // iPhoneの縦向き(viewport-fit=cover)を想定した値
      getSafeAreaInsets.mockReturnValue({ top: 59, right: 0, bottom: 34, left: 0 })
    })

    afterEach(() => {
      getSafeAreaInsets.mockReturnValue(NO_SAFE_AREA_INSETS)
    })

    // HINT: jsdomにはレイアウトが無いため、style.topとドラッグ量から画面上の位置を算出して返す
    const mockRectFromStyle = () =>
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
        this: HTMLElement,
      ) {
        const translateY = Number(
          this.style.transform.match(/translate\([^,]+,\s*(-?[\d.]+)px\)/)?.[1] ?? 0,
        )
        const top = (parseFloat(this.style.top) || 0) + translateY

        return {
          width: 0,
          height: 0,
          top,
          left: 0,
          right: 0,
          bottom: top,
          x: 0,
          y: 0,
          toJSON: () => {},
        }
      })

    const dragVertically = (deltaY: number) => {
      fireEvent.mouseDown(screen.getByRole('button', { name: 'エリアの位置' }), {
        clientX: 0,
        clientY: 500,
      })
      fireEvent.mouseMove(document, { clientX: 0, clientY: 500 + deltaY })
      fireEvent.mouseUp(document, { clientX: 0, clientY: 500 + deltaY })
    }

    const renderArea = (top: number) =>
      render(
        <IntlProvider locale="ja">
          <DraggableArea isOpen top={top} left={100} onClickClose={() => {}} heading="位置指定">
            <p>エリアの中身</p>
          </DraggableArea>
        </IntlProvider>,
      )

    it('safe area を除いた領域の中央に配置されること', () => {
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
        this: HTMLElement,
      ) {
        const size = this.isConnected ? { width: 200, height: 100 } : { width: 0, height: 0 }
        return { ...size, top: 0, left: 0, right: 0, bottom: 0, x: 0, y: 0, toJSON: () => {} }
      })

      render(
        <IntlProvider locale="ja">
          <DraggableArea isOpen onClickClose={() => {}} heading="中央寄せ">
            <p>エリアの中身</p>
          </DraggableArea>
        </IntlProvider>,
      )

      const area = screen.getByRole('dialog', { name: '中央寄せ' })

      // safe areaの上端 59 + safe areaを除いた高さの半分 - エリアの高さの半分
      expect(area.style.top).toBe(`${59 + (window.innerHeight - 59 - 34) / 2 - 50}px`)
      expect(area.style.left).toBe(`${window.innerWidth / 2 - 100}px`)
    })

    it('safe area の下端より上へはドラッグできないこと', () => {
      mockRectFromStyle()
      renderArea(100)

      dragVertically(200)
      dragVertically(-500)

      expect(screen.getByRole('dialog', { name: '位置指定' }).getBoundingClientRect().top).toBe(59)
    })

    it('初期位置が safe area に重なっている場合、位置が飛ばず、初期位置より上へはドラッグできないこと', () => {
      mockRectFromStyle()
      renderArea(20)

      dragVertically(-100)

      expect(screen.getByRole('dialog', { name: '位置指定' }).getBoundingClientRect().top).toBe(20)
    })
  })

  describe('ModelessDialog(alias)', () => {
    it('DraggableAreaと同じ動作をする', async () => {
      const handleClickClose = vi.fn()
      render(
        <IntlProvider locale="ja">
          <ModelessDialog isOpen onClickClose={handleClickClose} heading="座標指定表示">
            <p>エリアの中身</p>
          </ModelessDialog>
        </IntlProvider>,
      )

      expect(screen.getByRole('dialog', { name: '座標指定表示' })).toBeVisible()
      await userEvent.click(screen.getByRole('button', { name: '閉じる' }))
      expect(handleClickClose).toHaveBeenCalledTimes(1)
    })
  })

  describe('閉じる途中の children の保持', () => {
    const Probe: FC<{ value: string; log: string[] }> = ({ value, log }) => {
      useLayoutEffect(() => {
        log.push(value)
      })

      return <span data-testid="probe">{value}</span>
    }

    const Template: FC<{ log: string[] }> = ({ log }) => {
      const [isOpen, setIsOpen] = useState(false)
      const [value, setValue] = useState('initial')

      return (
        <>
          <button type="button" onClick={() => setIsOpen(true)}>
            open
          </button>
          <button type="button" onClick={() => setIsOpen(false)}>
            close
          </button>
          <button type="button" onClick={() => setValue('edited')}>
            edit
          </button>
          <button type="button" onClick={() => setValue('after closed')}>
            edit after closed
          </button>
          <button
            type="button"
            onClick={() => {
              setValue('closing')
              setIsOpen(false)
            }}
          >
            edit and close
          </button>
          <IntlProvider locale="ja">
            <DraggableArea isOpen={isOpen} heading="エリア">
              <Probe value={value} log={log} />
            </DraggableArea>
          </IntlProvider>
        </>
      )
    }

    const openAndEdit = () => {
      fireEvent.click(screen.getByRole('button', { name: 'open' }))
      fireEvent.click(screen.getByRole('button', { name: 'edit' }))
    }

    it('閉じた直後の描画から、閉じる直前の children で描画されること', async () => {
      const log: string[] = []
      render(<Template log={log} />)
      openAndEdit()
      log.length = 0

      fireEvent.click(screen.getByRole('button', { name: 'close' }))
      await act(async () => {})

      expect(new Set(log)).toEqual(new Set(['edited']))
      expect(screen.getByTestId('probe')).toHaveTextContent('edited')
    })

    it('閉じるのと同じイベント内での children の変更は反映されること', async () => {
      const log: string[] = []
      render(<Template log={log} />)
      openAndEdit()
      log.length = 0

      fireEvent.click(screen.getByRole('button', { name: 'edit and close' }))
      await act(async () => {})

      expect(new Set(log)).toEqual(new Set(['closing']))
    })

    it('閉じた後の children の変更は反映されないこと', async () => {
      const log: string[] = []
      render(<Template log={log} />)
      openAndEdit()
      fireEvent.click(screen.getByRole('button', { name: 'close' }))
      await act(async () => {})

      fireEvent.click(screen.getByRole('button', { name: 'edit after closed' }))
      await act(async () => {})

      expect(screen.getByTestId('probe')).toHaveTextContent('edited')
    })
  })
})
