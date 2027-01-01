import { expect, userEvent, waitFor, within } from 'storybook/test'

import { FormControl } from '../../../../FormGroup'
import { Cluster, Stack } from '../../../../Layout'
import { SingleCombobox } from '../SingleCombobox'

import { defaultItems, prefixes } from './SingleCombobox.stories'

import type { Meta, StoryObj } from '@storybook/react-vite'

// HINT: 実際の使い方と同じく、入力要素をFormControlで囲んで検証する
// ラベルを表示するとVRTの見た目が変わるため、VRTに限り、ラベルを視覚的に隠している
// (unrecommendedHideは、通常のストーリーやプロダクトでは基本的に使わない)
const HIDDEN_LABEL = { text: 'ラベル', unrecommendedHide: true }

type SingleComboboxType = typeof SingleCombobox<{ option: string }>

/* pict singleCombobox.pict
 * disabled        error   width   prefix  selectedItem
 * false   false   なし    なし    あり
 * false   true    あり    あり    なし
 * true    true    あり    なし    あり
 * true    false   あり    あり    なし
 * true    true    なし    なし    なし
 * true    false   なし    あり    あり
 */

const _cases: Array<Omit<Parameters<SingleComboboxType>[0], 'items'>> = [
  {
    disabled: false,
    readOnly: false,
    error: false,
    width: undefined,
    prefix: undefined,
    selectedItem: defaultItems['option 1'],
  },
  {
    disabled: false,
    readOnly: false,
    error: true,
    width: '15em',
    prefix: prefixes['あり'],
    selectedItem: null,
  },
  {
    disabled: true,
    readOnly: false,
    error: true,
    width: '15em',
    prefix: undefined,
    selectedItem:
      defaultItems[
        'アイテムのラベルが長い場合（ダミーテキストダミーテキストダミーテキストダミーテキスト）'
      ],
  },
  {
    disabled: true,
    readOnly: false,
    error: false,
    width: '15em',
    prefix: prefixes['あり'],
    selectedItem: null,
  },
  {
    disabled: true,
    readOnly: false,
    error: true,
    width: undefined,
    prefix: undefined,
    selectedItem: null,
  },
  {
    disabled: true,
    readOnly: false,
    error: false,
    width: undefined,
    prefix: prefixes['あり'],
    selectedItem: defaultItems['アイテムのラベルがReactNodeの場合'],
  },
  {
    disabled: false,
    readOnly: true,
    error: true,
    width: '15em',
    prefix: undefined,
    selectedItem:
      defaultItems[
        'アイテムのラベルが長い場合（ダミーテキストダミーテキストダミーテキストダミーテキスト）'
      ],
  },
  {
    disabled: false,
    readOnly: true,
    error: false,
    width: '15em',
    prefix: prefixes['あり'],
    selectedItem: null,
  },
  {
    disabled: false,
    readOnly: true,
    error: true,
    width: undefined,
    prefix: undefined,
    selectedItem: null,
  },
  {
    disabled: false,
    readOnly: true,
    error: false,
    width: undefined,
    prefix: prefixes['あり'],
    selectedItem: defaultItems['option 1'],
  },
]

const playSingle = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const canvas = within(canvasElement)
  const textboxes = await canvas.findAllByRole('combobox')

  await textboxes[textboxes.length - 1].click()

  const body = canvasElement.ownerDocument.body
  const option = await within(body).findByText('option 1')
  await userEvent.hover(option)
  const helpMessage = await within(body).findByText('入力でフィルタリングできます。')
  await userEvent.click(helpMessage) // カーソルの点滅によるVRTのフレーキーを避けるためにフォーカスを移動する
}

export default {
  title: 'Components/Combobox/SingleCombobox/VRT',
  component: SingleCombobox,
  render: (args) => (
    <Stack align="flex-start" gap={2} className="shr-h-screen">
      <Cluster>
        {_cases.map((props, i) => (
          <FormControl key={i} label={HIDDEN_LABEL}>
            <SingleCombobox {...args} {...props} items={Object.values(defaultItems)} />
          </FormControl>
        ))}
      </Cluster>
      <FormControl label={HIDDEN_LABEL}>
        <SingleCombobox
          {...args}
          name="default"
          selectedItem={null}
          items={Object.values(defaultItems)}
          dropdownHelpMessage="入力でフィルタリングできます。"
        />
      </FormControl>
    </Stack>
  ),
  play: playSingle,
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
} as Meta<SingleComboboxType>

export const VRT: StoryObj<typeof SingleCombobox> = {}

export const VRTForcedColors: StoryObj<typeof SingleCombobox> = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}

const playOnRightEdge = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const canvas = within(canvasElement)
  const textbox = await canvas.findByRole('combobox')

  textbox.click()

  const body = canvasElement.ownerDocument.body
  const option = await within(body).findByText('option 1')
  await userEvent.hover(option)
  const helpMessage = await within(body).findByText('入力でフィルタリングできます。')
  await userEvent.click(helpMessage) // カーソルの点滅によるVRTのフレーキーを避けるためにフォーカスを移動する
}

// 画面の右端に寄せた場合に、ドロップダウンが指定された幅を保ったまま左方向に表示されることを確認する
export const VRTOnRightEdge: StoryObj<SingleComboboxType> = {
  render: (args) => (
    <div className="shr-flex shr-h-screen shr-justify-end">
      <FormControl label={HIDDEN_LABEL}>
        <SingleCombobox
          {...args}
          name="onRightEdge"
          selectedItem={null}
          dropdownWidth="30rem"
          items={Object.values(defaultItems)}
          dropdownHelpMessage="入力でフィルタリングできます。"
        />
      </FormControl>
    </div>
  ),
  play: playOnRightEdge,
}

const playNoResult = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const canvas = within(canvasElement)
  const textbox = await canvas.findByRole('combobox')

  await userEvent.click(textbox)
  await userEvent.type(textbox, '絶対に一致しない検索文字列')

  // HINT: メッセージはLiveRegionが表示し、同じ文言を読み上げ用の要素(role="status")へ遅れて複製する。
  // 文言だけで探すと、複製の前後で一致する要素の数が変わるため、複製まで済んだ状態を待つ
  const body = canvasElement.ownerDocument.body
  await waitFor(() =>
    expect(within(body).getByRole('status')).toHaveTextContent(
      '一致する選択肢が見つかりませんでした。検索条件を変更してもう一度お試しください。',
    ),
  )
}

// 候補が無い場合の長いメッセージが、幅の狭いドロップダウン内で折り返されて表示され、
// 親要素の外にはみ出ないことを確認する
export const VRTNoResult: StoryObj<SingleComboboxType> = {
  render: (args) => (
    <div className="shr-w-[10em]">
      <FormControl label={HIDDEN_LABEL}>
        <SingleCombobox
          {...args}
          name="noResult"
          selectedItem={null}
          noResultText="一致する選択肢が見つかりませんでした。検索条件を変更してもう一度お試しください。"
          items={Object.values(defaultItems)}
        />
      </FormControl>
    </div>
  ),
  play: playNoResult,
}

const firstOpenItems = [
  defaultItems['option 1'],
  defaultItems['option 2'],
  defaultItems['option 4'],
]

const createPlayOnFirstOpen =
  (direction: 'up' | 'down', query?: string) =>
  async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement)
    const textbox = await canvas.findByRole('combobox')

    await userEvent.click(textbox)

    if (query) {
      await userEvent.type(textbox, query)
    }

    const body = canvasElement.ownerDocument.body
    // HINT: 表示位置の検証の対象は、listboxを包むドロップダウン全体
    const listbox = (await within(body).findByRole('listbox')).parentElement!
    const helpMessage = await within(body).findByText(
      '入力でフィルタリングできます。選択肢が見つからない場合は、管理者に問い合わせてください。',
    )
    await userEvent.click(helpMessage) // カーソルの点滅によるVRTのフレーキーを避けるためにフォーカスを移動する

    const triggerRect = textbox.closest('[role="group"]')!.getBoundingClientRect()
    const listboxRect = listbox.getBoundingClientRect()
    // リストボックスはトリガーと2px重なるように配置される
    const gap =
      direction === 'up'
        ? triggerRect.top - listboxRect.bottom
        : listboxRect.top - triggerRect.bottom

    await expect(Math.round(gap)).toBe(-2)
  }

const renderOnFirstOpen =
  (bottomSpace: string): StoryObj<SingleComboboxType>['render'] =>
  (args) => (
    <div
      className="shr-box-border shr-flex shr-h-screen shr-items-end"
      style={{ paddingBottom: bottomSpace }}
    >
      <FormControl label={HIDDEN_LABEL}>
        <SingleCombobox
          {...args}
          name="firstOpen"
          selectedItem={null}
          width="25rem"
          items={firstOpenItems}
          dropdownHelpMessage="入力でフィルタリングできます。選択肢が見つからない場合は、管理者に問い合わせてください。"
        />
      </FormControl>
    </div>
  )

// 下の空きがリストボックスのmax-heightより小さく、実際の高さより小さい場合に、
// 初回に開いたときもトリガーとの間に隙間を空けずに上側に表示されることを確認する
export const VRTOpenUpwardOnFirstOpen: StoryObj<SingleComboboxType> = {
  render: renderOnFirstOpen('100px'),
  play: createPlayOnFirstOpen('up'),
}

// 下の空きがリストボックスのmax-heightより小さく、実際の高さより大きい場合に、
// 初回に開いたときも下側に表示されることを確認する
export const VRTOpenDownwardOnFirstOpen: StoryObj<SingleComboboxType> = {
  render: renderOnFirstOpen('220px'),
  play: createPlayOnFirstOpen('down'),
}

const createShortViewportParameters = (height: number) => {
  const name = `vrtShort${height}`

  return {
    globals: {
      viewport: { value: name },
    },
    parameters: {
      viewport: {
        options: {
          [name]: {
            name: `VRT Short (${height}px)`,
            styles: { width: '1200px', height: `${height}px` },
          },
        },
      },
      chromatic: {
        modes: {
          [name]: { viewport: name },
        },
      },
    },
  }
}

// 上下どちらにも max-height 分の空きがないが、上の空きは実際の高さより大きい場合に、
// 初回に開いたときもトリガーとの間に隙間を空けずに上側に表示されることを確認する
// (幅0で測った高さで一度縮めて表示した後、縮めた高さが残ったまま測り直すと隙間ができていた)
export const VRTOpenUpwardInShortViewportOnFirstOpen: StoryObj<SingleComboboxType> = {
  ...createShortViewportParameters(340),
  render: renderOnFirstOpen('100px'),
  play: createPlayOnFirstOpen('up'),
}

// 上下どちらにも実際の高さ分の空きがなく縮めて表示した状態から、入力して候補を減らした場合に、
// トリガーとの間に隙間を空けずに上側に表示されることを確認する
export const VRTFilterAfterShrinkOnFirstOpen: StoryObj<SingleComboboxType> = {
  ...createShortViewportParameters(280),
  render: renderOnFirstOpen('100px'),
  play: createPlayOnFirstOpen('up', 'option 1'),
}
