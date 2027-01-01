import { act, render, screen } from '@testing-library/react'
import { useRef } from 'react'
import { vi } from 'vitest'

import { IntlProvider } from '../../../../intl'
import { ListBox, useListbox } from '../useListbox'

class MockIntersectionObserver {
  static instances: MockIntersectionObserver[] = []
  callback: IntersectionObserverCallback

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    MockIntersectionObserver.instances.push(this)
  }

  observe = vi.fn()
  disconnect = vi.fn()
}

const OPTION_COUNT = 250

const buildOptions = (count: number) =>
  Array.from({ length: count }, (_, i) => ({
    id: `id-${i}`,
    selected: false,
    isNew: false,
    item: { label: `option${i}`, value: `value-${i}` },
  }))

describe('ListBox の表示位置', () => {
  const options = buildOptions(3)

  const Fixture = ({ isExpanded }: { isExpanded: boolean }) => {
    const triggerRef = useRef<HTMLButtonElement>(null)
    const { listBoxProps } = useListbox({ options, onSelect: () => {}, isExpanded, triggerRef })

    return (
      <>
        <button ref={triggerRef} type="button">
          候補を開く
        </button>
        <ListBox {...listBoxProps} />
      </>
    )
  }

  it('幅確定後に候補が収まる場合は初回から入力欄の下に表示する', () => {
    const { rerender } = render(<Fixture isExpanded={false} />)
    const trigger = screen.getByRole('button', { name: '候補を開く' })
    const bottom = window.innerHeight - 160
    trigger.getBoundingClientRect = () => new DOMRect(50, bottom - 40, 240, 40)

    // HINT: 位置・高さの計算対象は、listboxを包むスクロール領域
    const listbox = screen.getByRole('listbox', { hidden: true }).parentElement!
    listbox.style.maxHeight = '300px'
    Object.defineProperty(listbox, 'scrollHeight', {
      get: () => (listbox.style.width === '240px' ? 120 : 300),
    })

    rerender(<Fixture isExpanded />)

    expect(listbox.parentElement).toHaveStyle({ top: `${bottom - 2}px` })
  })
})

describe('ListBox のlistbox', () => {
  const renderListBox = (props: {
    options: ReturnType<typeof buildOptions>
    isLoading?: boolean
  }) =>
    render(
      <IntlProvider locale="ja">
        <ListBox
          {...props}
          listBoxRef={() => undefined}
          activeOptionId={undefined}
          listBoxId="listbox"
          isExpanded
          listBoxRect={{ top: 0, left: 0 }}
          triggerWidth={100}
          handleAdd={undefined}
          handleHoverOption={() => {}}
          handleSelect={() => {}}
          dropdownHelpMessage="補足のメッセージ"
        />
      </IntlProvider>,
    )

  it('選択肢がある場合、listboxは選択肢だけを含むこと', () => {
    renderListBox({ options: buildOptions(3) })

    const listbox = screen.getByRole('listbox')

    expect(listbox).toHaveAttribute('id', 'listbox')
    expect(Array.from(listbox.children).map((child) => child.getAttribute('role'))).toEqual([
      'option',
      'option',
      'option',
    ])
    expect(listbox).not.toHaveTextContent('補足のメッセージ')
  })

  it('一致する選択肢が無い場合、listboxは非表示になり、該当なしの表示はlistboxの外に出力されること', () => {
    renderListBox({ options: [] })

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()

    // HINT: 入力要素のaria-controlsが参照するため、要素自体は出力する
    const listbox = document.getElementById('listbox')!

    expect(listbox).toHaveAttribute('role', 'listbox')
    expect(listbox).toBeEmptyDOMElement()
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(screen.getByRole('status').closest('[role="listbox"]')).toBeNull()
  })

  it('読み込み中の場合、listboxは非表示になり、ローダーはlistboxの外に出力されること', () => {
    renderListBox({ options: buildOptions(3), isLoading: true })

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(document.getElementById('listbox')).toBeEmptyDOMElement()
    expect(document.querySelector('.smarthr-ui-Loader')!.closest('[role="listbox"]')).toBeNull()
  })
})

describe('ListBox - Intersection(スクロール末端検知による追加読み込み)', () => {
  const options = buildOptions(OPTION_COUNT)
  const listBoxRef = () => undefined

  beforeEach(() => {
    MockIntersectionObserver.instances = []
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  const renderListBox = () =>
    render(
      <ListBox
        listBoxRef={listBoxRef}
        activeOptionId={undefined}
        listBoxId="listbox"
        isExpanded
        listBoxRect={{ top: 0, left: 0 }}
        triggerWidth={100}
        handleAdd={undefined}
        handleHoverOption={() => {}}
        handleSelect={() => {}}
        options={options}
      />,
    )

  const intersect = () => {
    const observer = MockIntersectionObserver.instances.at(-1)!

    act(() => {
      observer.callback(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        observer as unknown as IntersectionObserver,
      )
    })
  }

  it('初期表示は先頭から100件のみで、末尾に監視要素が配置され観測が開始される', () => {
    renderListBox()

    expect(screen.getByText('option99')).toBeInTheDocument()
    expect(screen.queryByText('option100')).not.toBeInTheDocument()

    expect(MockIntersectionObserver.instances).toHaveLength(1)
    expect(MockIntersectionObserver.instances[0].observe).toHaveBeenCalledTimes(1)
  })

  it('監視要素が交差すると表示件数が100件ずつ増える', () => {
    renderListBox()

    intersect()

    expect(screen.getByText('option199')).toBeInTheDocument()
    expect(screen.queryByText('option200')).not.toBeInTheDocument()
  })

  it('全件表示に達すると監視要素が消え、observerがdisconnectされる', () => {
    renderListBox()

    intersect()

    const observerAfterFirstIntersect = MockIntersectionObserver.instances.at(-1)!

    intersect()

    expect(screen.getByText('option249')).toBeInTheDocument()
    expect(observerAfterFirstIntersect.disconnect).toHaveBeenCalledTimes(1)
  })
})
