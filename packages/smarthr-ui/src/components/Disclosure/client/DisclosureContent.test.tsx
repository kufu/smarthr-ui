import { act, render, screen, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { StrictMode } from 'react'

import { IntlProvider } from '../../../intl'
import { Button } from '../../Button'

import { DisclosureContent } from './DisclosureContent'
import { DisclosureTrigger } from './DisclosureTrigger'

describe('Disclosure', () => {
  describe('isOpen未設定', () => {
    beforeEach(() => {
      render(
        <div className="App">
          <DisclosureTrigger targetId="dc">
            <Button>押してね</Button>
          </DisclosureTrigger>

          <DisclosureContent id="dc">
            <p>これは詳細です</p>
          </DisclosureContent>
        </div>,
      )
    })

    test('開閉できる', async () => {
      await userEvent.click(screen.getByRole('button', { name: '押してね', expanded: false }))

      await waitFor(async () => {
        expect(screen.getByText('これは詳細です')).toBeInTheDocument()
      })

      await userEvent.click(screen.getByRole('button', { name: '押してね', expanded: true }))

      await waitFor(async () => {
        expect(screen.queryByText('これは詳細です')).toBeNull()
      })
    })
  })

  describe('トリガーボタンが disabled の場合', () => {
    it('クリックしても開かないこと', async () => {
      render(
        <div className="App">
          <DisclosureTrigger targetId="dc">
            <Button disabled>押してね</Button>
          </DisclosureTrigger>

          <DisclosureContent id="dc">
            <p>これは詳細です</p>
          </DisclosureContent>
        </div>,
      )

      act(() => {
        screen.getByRole('button', { name: '押してね' }).click()
      })

      // useDisclosure は requestAnimationFrame 経由で状態更新する
      await act(async () => {
        await new Promise<void>((resolve) => {
          requestAnimationFrame(() => resolve())
        })
      })

      expect(screen.queryByText('これは詳細です')).toBeNull()
    })
  })

  describe('トリガーボタンが loading の場合', () => {
    it('クリックしても開かないこと', async () => {
      render(
        // loading 中の Button は「処理中」テキストを描画するため IntlProvider が必要
        <IntlProvider locale="ja">
          <div className="App">
            <DisclosureTrigger targetId="dc">
              <Button loading>押してね</Button>
            </DisclosureTrigger>

            <DisclosureContent id="dc">
              <p>これは詳細です</p>
            </DisclosureContent>
          </div>
        </IntlProvider>,
      )

      act(() => {
        // loading 中は accessible name に「処理中」が付与されるため部分一致で取得する
        screen.getByRole('button', { name: /押してね/ }).click()
      })

      // useDisclosure は requestAnimationFrame 経由で状態更新する
      await act(async () => {
        await new Promise<void>((resolve) => {
          requestAnimationFrame(() => resolve())
        })
      })

      expect(screen.queryByText('これは詳細です')).toBeNull()
    })
  })

  describe('DisclosureContentよりもさきにDisclosureTriggerがある場合', () => {
    beforeEach(() => {
      render(
        <div className="App">
          <DisclosureTrigger targetId="dc">
            <Button>開く</Button>
          </DisclosureTrigger>

          <DisclosureContent id="dc" isOpen>
            <p>これは詳細です</p>
          </DisclosureContent>
        </div>,
      )
    })

    test('isOpenが反映される', async () => {
      await waitFor(() => {
        expect(screen.getByText('これは詳細です')).toBeInTheDocument()
      })
    })

    test('isOpenを指定していても、ボタンを押すと閉じる', async () => {
      // HINT: isOpen は、値が変わったときに開閉状態へ反映される指定で、開いた状態を固定するものではない。
      // 利用者がトリガーを押すと、開閉が切り替わる(反映は、useDisclosure が animation frame を待ってから行う)
      await userEvent.click(await screen.findByRole('button', { name: '開く', expanded: true }))

      await waitFor(() => {
        expect(screen.queryByText('これは詳細です')).toBeNull()
      })
      expect(screen.getByRole('button', { name: '開く', expanded: false })).toBeInTheDocument()
    })
  })

  describe('isOpenの制御を再開する場合', () => {
    test('isOpen={true}→undefined(外部操作でfalseに)→isOpen={true}で再度開く', async () => {
      const Wrapper = ({ isOpen }: { isOpen: boolean | undefined }) => (
        <div className="App">
          <DisclosureTrigger targetId="dc">
            <Button>押してね</Button>
          </DisclosureTrigger>

          <DisclosureContent id="dc" isOpen={isOpen}>
            <p>これは詳細です</p>
          </DisclosureContent>
        </div>
      )

      const { rerender } = render(<Wrapper isOpen={true} />)

      await waitFor(() => {
        expect(screen.getByText('これは詳細です')).toBeInTheDocument()
      })

      // isOpenをundefinedにする(非制御化)
      rerender(<Wrapper isOpen={undefined} />)

      // 外部操作(トリガークリック)でexpandedをfalseにする
      await userEvent.click(screen.getByRole('button', { name: '押してね', expanded: true }))

      await waitFor(() => {
        expect(screen.queryByText('これは詳細です')).toBeNull()
      })

      // 再度isOpen={true}に戻す
      rerender(<Wrapper isOpen={true} />)

      await waitFor(() => {
        expect(screen.getByText('これは詳細です')).toBeInTheDocument()
      })
    })
  })

  describe('SHRUI-1324: DisclosureContentよりもあとにDisclosureTriggerがある場合', () => {
    beforeEach(() => {
      render(
        <div className="App">
          <DisclosureContent id="dc" isOpen>
            <p>これは詳細です</p>
          </DisclosureContent>

          <DisclosureTrigger targetId="dc">
            <Button>開く</Button>
          </DisclosureTrigger>
        </div>,
      )
    })

    test('isOpenが反映される', async () => {
      await waitFor(() => {
        expect(screen.getByText('これは詳細です')).toBeInTheDocument()
      })
    })

    test('isOpenを指定していても、ボタンを押すと閉じる', async () => {
      // HINT: isOpen は、値が変わったときに開閉状態へ反映される指定で、開いた状態を固定するものではない。
      // 利用者がトリガーを押すと、開閉が切り替わる(反映は、useDisclosure が animation frame を待ってから行う)
      await userEvent.click(await screen.findByRole('button', { name: '開く', expanded: true }))

      await waitFor(() => {
        expect(screen.queryByText('これは詳細です')).toBeNull()
      })
      expect(screen.getByRole('button', { name: '開く', expanded: false })).toBeInTheDocument()
    })
  })

  describe('StrictMode の場合', () => {
    test.each([
      ['DisclosureContentよりもさきにDisclosureTriggerがある', 'trigger-first'],
      ['DisclosureContentよりもあとにDisclosureTriggerがある', 'content-first'],
    ])('%s場合、初回の isOpen が反映される', async (_, order) => {
      const trigger = (
        <DisclosureTrigger targetId="dc">
          <Button>開く</Button>
        </DisclosureTrigger>
      )
      const content = (
        <DisclosureContent id="dc" isOpen>
          <p>これは詳細です</p>
        </DisclosureContent>
      )

      render(
        <StrictMode>
          <div className="App">
            {order === 'trigger-first' ? trigger : content}
            {order === 'trigger-first' ? content : trigger}
          </div>
        </StrictMode>,
      )

      // useDisclosure は requestAnimationFrame 経由で状態更新するため、取り消されていないかを確かめるために1フレーム待つ
      await act(async () => {
        await new Promise<void>((resolve) => {
          requestAnimationFrame(() => resolve())
        })
      })

      expect(screen.getByText('これは詳細です')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: '開く', expanded: true })).toBeInTheDocument()
    })
  })
})
