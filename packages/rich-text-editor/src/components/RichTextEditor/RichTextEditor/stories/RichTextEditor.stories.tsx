import { useState } from 'react'
import { Button, Cluster, FormControl, Stack } from 'smarthr-ui'

import { RichTextViewer } from '../../RichTextViewer/RichTextViewer'
import { ALL_FEATURES } from '../../extensions/configureExtensions'
import { RichTextEditor } from '../RichTextEditor'

import type { RichTextJSON, RichTextVideo } from '../../types'
import type { Meta, StoryObj } from '@storybook/react-vite'

// blob: の URL は保存しても次の表示で読めず受け付けられないため、選んだファイルに関わらず
// Storybook が配信する画像を返す
const mockImageUpload = async (file: File) => {
  await new Promise((resolve) => setTimeout(resolve, 5000))
  return { src: '/fixtures/sample-png.png', alt: file.name }
}

const mockImageUploadError = (error: unknown, file: File) => {
  console.error('image upload failed:', file.name, error)
}

const SAMPLE_VIDEOS: RichTextVideo[] = [
  {
    src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    title: 'サンプル動画A',
    poster: '/fixtures/sample-jpeg.jpg',
    duration: 5,
  },
  {
    src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4',
    title: 'サンプル動画B',
    duration: 6,
  },
  {
    src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    title: 'Sample Video C',
    duration: 125,
  },
  { src: '//example.com/a.mp4', title: '不正な src の動画' },
]

const loadSampleVideos = ({ signal }: { signal: AbortSignal }) =>
  new Promise<readonly RichTextVideo[]>((resolve, reject) => {
    const timer = setTimeout(() => resolve(SAMPLE_VIDEOS), 600)

    signal.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(signal.reason)
    })
  })

const meta = {
  title: 'Editor/RichTextEditor',
  component: RichTextEditor,
  render: ({ outputFormat: _, onChange: __, ...rest }) => (
    <FormControl label="リッチテキストエディタ">
      <RichTextEditor {...rest} />
    </FormControl>
  ),
  args: {
    features: ALL_FEATURES,
  },
  argTypes: {
    disabled: { description: '非活性', type: 'boolean' },
    readOnly: { description: '読み取り専用', type: 'boolean' },
    error: { description: 'エラー状態', type: 'boolean' },
    hideToolbar: { description: 'ツールバー非表示', type: 'boolean' },
    width: { description: 'コンポーネント全体の幅。数値はpx', control: 'text' },
    height: {
      description: 'エディタ領域の高さ。数値はpx。resizableのときは初期値',
      control: 'text',
    },
    resizable: { description: 'エディタ領域を縦方向にリサイズできるようにする', type: 'boolean' },
  },
  parameters: {
    layout: 'padded',
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof RichTextEditor>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: ({ outputFormat: _, onChange: __, ...rest }) => {
    const [value, setValue] = useState<RichTextJSON | undefined>()
    return (
      <Stack>
        <FormControl label="リッチテキストエディタ">
          <RichTextEditor
            {...rest}
            placeholder="ここに本文を入力してください"
            showCharacterCount
            loadVideos={loadSampleVideos}
            onChange={(json) => setValue(json)}
            onImageUpload={mockImageUpload}
            onImageUploadError={mockImageUploadError}
          />
        </FormControl>
        <details>
          <summary>JSON出力</summary>
          <pre style={{ fontSize: 12 }}>{JSON.stringify(value, null, 2)}</pre>
        </details>
      </Stack>
    )
  },
}

export const AllFeatures: Story = {
  args: {
    placeholder: '全機能が有効です',
    loadVideos: loadSampleVideos,
  },
}

export const Controlled: Story = {
  render: ({ outputFormat: _, onChange: __, ...rest }) => {
    const [value, setValue] = useState<RichTextJSON>({
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [{ type: 'text', text: 'Controlled content' }],
        },
      ],
    })
    return (
      <FormControl label="Controlled">
        <RichTextEditor {...rest} value={value} onChange={(json) => setValue(json)} />
      </FormControl>
    )
  },
}

export const Uncontrolled: Story = {
  args: {
    defaultValue: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [{ type: 'text', text: 'Default content' }],
        },
      ],
    },
  },
}

export const ReadOnly: Story = {
  name: 'readOnly',
  args: {
    readOnly: true,
    defaultValue: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'This is ' },
            { type: 'text', marks: [{ type: 'bold' }], text: 'read only' },
            { type: 'text', text: ' content.' },
          ],
        },
      ],
    },
  },
}

export const Disabled: Story = {
  name: 'disabled',
  args: {
    disabled: true,
    placeholder: '編集できません',
  },
}

export const WithError: Story = {
  name: 'error',
  render: ({ outputFormat: _, onChange: __, ...rest }) => (
    <FormControl errorMessages="入力内容にエラーがあります" label="エラー状態">
      <RichTextEditor {...rest} />
    </FormControl>
  ),
  args: {
    error: true,
    placeholder: 'エラーがあります',
  },
}

export const MinimalFeatures: Story = {
  args: {
    features: [],
    placeholder: 'テキストを入力',
  },
}

export const ImageEditing: Story = {
  name: '画像編集（フローティングツールバー）',
  render: ({ outputFormat: _, onChange: __, ...rest }) => (
    <FormControl label="画像編集">
      <RichTextEditor
        {...rest}
        defaultValue={{
          type: 'doc',
          content: [
            {
              type: 'paragraph',
              content: [
                { type: 'text', text: '画像をクリックすると上部に操作バーが表示されます。' },
              ],
            },
            {
              type: 'image',
              attrs: { src: 'https://placehold.co/400x300.png', alt: 'サンプル画像' },
            },
            { type: 'paragraph' },
          ],
        }}
        features={['image', 'bold']}
        onImageUpload={mockImageUpload}
        onImageUploadError={mockImageUploadError}
      />
    </FormControl>
  ),
}

export const ColorPickerWithExistingContent: Story = {
  name: 'カラーピッカー: 既存コンテンツの色読み込み',
  parameters: {
    // 任意の文字色を持つ既存の内容を読み込む動作の見本のため、コントラスト比の検査の対象から外している
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
  args: {
    defaultValue: {
      format: 'html',
      content:
        '<p>色付きテキストを選択してカラーピッカー(A)を開くと、現在の色が反映されます。</p>' +
        '<p><span style="color: rgb(255, 0, 0)">rgb()形式の赤</span>(rgb(255, 0, 0) → #ff0000 として読み込まれる)</p>' +
        '<p><span style="color: #fff">#fff 短縮形式 (背景白なので見えませんが、3桁hex → #ffffff として読み込まれる)</span></p>' +
        '<p><span style="color: #9e3b4e">標準パレットの赤 (#9e3b4e)</span> — 標準スウォッチにチェックが出る</p>' +
        '<p><span style="color: #ff6600">標準にない橙 (#ff6600)</span> — カスタムスウォッチにチェックが出る</p>' +
        '<p><span style="color: rgb(116, 74, 157)">標準と一致するrgb (#744a9d 紫)</span> — 標準スウォッチにチェックが出る</p>',
    },
  },
}

export const BackgroundColorPickerWithExistingContent: Story = {
  name: '背景色ピッカー: 既存コンテンツの背景色読み込み',
  args: {
    defaultValue: {
      format: 'html',
      content:
        '<p>背景色付きテキストを選択して背景色ピッカー(ハイライト)を開くと、現在の色が反映されます。</p>' +
        '<p><span style="background-color: #f1e8ce">黄色ハイライト (#f1e8ce) — 標準パレットにチェックが出る</span></p>' +
        '<p><span style="background-color: #cef0f1">水色ハイライト (#cef0f1) — 標準パレットにチェックが出る</span></p>' +
        '<p><span style="background-color: #ff9900">標準にない橙 (#ff9900) — カスタムスウォッチにチェックが出る</span></p>' +
        '<p><span style="background-color: #f1e8ce"><span style="color: #9e3b4e">背景色と文字色の組み合わせ</span></span></p>',
    },
  },
}

export const HTMLIntegration: Story = {
  name: 'HTML入出力',
  render: ({ outputFormat: _, onChange: __, ...rest }) => {
    const [output, setOutput] = useState('')
    return (
      <Stack>
        <FormControl label="HTML入力 → HTML出力">
          <RichTextEditor
            {...rest}
            defaultValue={{
              format: 'html',
              content:
                '<h2>既存のHTML</h2><p>このデータは<strong>HTML形式</strong>で保存されていました。</p><ul><li>項目1</li><li>項目2</li></ul>',
            }}
            outputFormat="html"
            onChange={(value) => setOutput(value)}
          />
        </FormControl>
        {output && (
          <details>
            <summary>HTML出力</summary>
            <pre style={{ fontSize: 12 }}>{output}</pre>
          </details>
        )}
      </Stack>
    )
  },
}

export const WithCharacterCount: Story = {
  name: '文字数カウント（showCharacterCount）',
  args: {
    showCharacterCount: true,
    placeholder: '入力すると下部に文字数が表示されます',
  },
}

export const CustomHeadingLevels: Story = {
  name: '見出しレベル制限（headingLevels）',
  render: ({ outputFormat: _, onChange: __, ...rest }) => (
    <Stack gap={1.5}>
      <FormControl label="H2〜H4のみ（H1なし）">
        <RichTextEditor
          {...rest}
          headingLevels={[2, 3, 4]}
          placeholder="見出しドロップダウンにH1が表示されません"
        />
      </FormControl>
      <FormControl label="H1〜H2のみ">
        <RichTextEditor
          {...rest}
          headingLevels={[1, 2]}
          placeholder="見出しドロップダウンにH1とH2のみ表示されます"
        />
      </FormControl>
    </Stack>
  ),
  args: {
    features: ['bold', 'italic', 'heading', 'bulletList', 'orderedList', 'link'],
  },
}

export const FixedSize: Story = {
  name: 'サイズ指定（width / height）',
  render: ({ outputFormat: _, onChange: __, ...rest }) => (
    <Stack gap={1.5}>
      <FormControl label="高さ200px固定">
        <RichTextEditor
          {...rest}
          placeholder="内容が溢れたらスクロールします"
          showCharacterCount
          height={200}
        />
      </FormControl>
      <FormControl label="幅400px・高さ150px">
        <RichTextEditor {...rest} placeholder="widthとheightを併用" width={400} height={150} />
      </FormControl>
      <FormControl label="高さを相対値で指定（30vh）">
        <RichTextEditor {...rest} placeholder="文字列はそのままCSSの値になります" height="30vh" />
      </FormControl>
    </Stack>
  ),
}

export const Resizable: Story = {
  name: '縦リサイズ（resizable）',
  render: ({ outputFormat: _, onChange: __, ...rest }) => (
    <Stack gap={1.5}>
      <FormControl label="文字数カウントあり">
        <RichTextEditor
          {...rest}
          resizable
          placeholder="右下のハンドルで高さを変えられます"
          showCharacterCount
          height={200}
        />
      </FormControl>
      <FormControl label="文字数カウントなし">
        <RichTextEditor
          {...rest}
          resizable
          placeholder="文字数カウントが無くてもハンドルは右下に出ます"
          height={200}
        />
      </FormControl>
      <FormControl label="readOnly（ハンドルなし）">
        <RichTextEditor
          {...rest}
          readOnly
          defaultValue={{
            type: 'doc',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'readOnlyのときはハンドルを表示しません' }],
              },
            ],
          }}
          resizable
          height={150}
        />
      </FormControl>
      <FormControl label="disabled（ハンドルなし）">
        <RichTextEditor
          {...rest}
          disabled
          resizable
          placeholder="disabledのときはハンドルを表示しません"
          height={150}
        />
      </FormControl>
    </Stack>
  ),
}

export const InForm: Story = {
  name: 'フォームの中で使う',
  render: ({ outputFormat: _, onChange: __, ...rest }) => {
    const [submitCount, setSubmitCount] = useState(0)

    return (
      <form
        onSubmit={(e) => {
          e.preventDefault()
          setSubmitCount((count) => count + 1)
        }}
      >
        <Stack>
          <FormControl label="リッチテキストエディタ">
            <RichTextEditor {...rest} />
          </FormControl>
          <Cluster inline align="center">
            <Button type="submit" variant="primary">
              保存
            </Button>
            <span>親フォームの送信回数: {submitCount}</span>
          </Cluster>
        </Stack>
      </form>
    )
  },
}

export const TableEditing: Story = {
  name: 'テーブルの行・列・セル操作',
  render: ({ outputFormat: _, onChange: __, ...rest }) => {
    const [value, setValue] = useState<RichTextJSON>({
      type: 'doc',
      content: [
        {
          type: 'table',
          content: [
            ['名前', '役割', '部署', '勤務地'],
            ['山田 花子', 'シニアエンジニア', '開発部', '東京'],
            ['佐藤 太郎', 'プロダクトマネージャー', 'プロダクト部', '大阪'],
            ['鈴木 美咲', 'UXデザイナー', 'デザイン部', '福岡'],
            ['田中 健太', 'データアナリスト', '分析部', 'リモート'],
          ].map((cells, row) => ({
            type: 'tableRow',
            content: cells.map((text) => ({
              type: row === 0 ? 'tableHeader' : 'tableCell',
              attrs: { colwidth: [180] },
              content: [{ type: 'paragraph', content: [{ type: 'text', text }] }],
            })),
          })),
        },
        { type: 'paragraph', content: [{ type: 'text', text: '表の外にも移動できます。' }] },
      ],
    })
    return (
      <Stack>
        <FormControl
          label="テーブルの編集"
          helpMessage="行・列・セルのボタンから操作できます。セル内でAlt+EnterまたはShift+F10を押してもメニューが開きます。"
        >
          <RichTextEditor {...rest} value={value} onChange={setValue} />
        </FormControl>
        <div>
          <p>保存内容の表示</p>
          <RichTextViewer content={value} />
        </div>
      </Stack>
    )
  },
}

export const VideoEmbedding: Story = {
  name: '動画の埋め込み',
  render: ({ outputFormat: _, onChange: __, ...rest }) => {
    const [value, setValue] = useState<RichTextJSON>({
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'ツールバーの動画のボタンから、アップロード済みの動画を選んで挿入できます。',
            },
          ],
        },
        {
          type: 'video',
          attrs: {
            src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
            title: 'サンプル動画A',
          },
        },
        { type: 'paragraph' },
      ],
    })

    return (
      <Stack>
        <FormControl
          label="動画の埋め込み"
          helpMessage="動画をクリックして選ぶと、操作バーが出ます。選んだ状態で Alt+Enter を押すと操作バーへ移ります。"
        >
          <RichTextEditor
            {...rest}
            value={value}
            loadVideos={loadSampleVideos}
            onChange={setValue}
          />
        </FormControl>
        <div>
          <p>保存内容の表示</p>
          <RichTextViewer content={value} />
        </div>
      </Stack>
    )
  },
}

export const SlashCommand: Story = {
  name: 'スラッシュコマンド',
  render: ({ outputFormat: _, onChange: __, ...rest }) => {
    const [value, setValue] = useState<RichTextJSON>({
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: '空の行で / か ／ を打つと、その行をブロックに置き換えるメニューが開きます。',
            },
          ],
        },
        { type: 'paragraph' },
      ],
    })

    return (
      <Stack>
        <FormControl
          label="スラッシュコマンド"
          helpMessage="↑↓ で選び、Enter で挿入、Esc で閉じます。打った文字で絞り込めます（例: みだし、list、h2）。"
        >
          <RichTextEditor
            {...rest}
            value={value}
            loadVideos={loadSampleVideos}
            onChange={setValue}
            onImageUpload={mockImageUpload}
            onImageUploadError={mockImageUploadError}
          />
        </FormControl>
        <div>
          <p>保存内容の表示</p>
          <RichTextViewer content={value} />
        </div>
      </Stack>
    )
  },
}

const blockActionsCell = (text: string) => ({
  type: 'tableCell',
  content: [{ type: 'paragraph', content: [{ type: 'text', text }] }],
})

export const BlockActions: Story = {
  name: 'ブロック操作',
  render: ({ outputFormat: _, onChange: __, ...rest }) => {
    const [value, setValue] = useState<RichTextJSON>({
      type: 'doc',
      content: [
        { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'はじめに' }] },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'ブロックの左の ⋮⋮ をドラッグすると並べ替えられ、クリックするとメニューが開きます。',
            },
          ],
        },
        {
          type: 'bulletList',
          content: ['項目1', '項目2'].map((text) => ({
            type: 'listItem',
            content: [{ type: 'paragraph', content: [{ type: 'text', text }] }],
          })),
        },
        {
          type: 'table',
          content: [
            { type: 'tableRow', content: [blockActionsCell('名前'), blockActionsCell('説明')] },
            {
              type: 'tableRow',
              content: [blockActionsCell('移動'), blockActionsCell('上下に動かす')],
            },
          ],
        },
        {
          type: 'video',
          attrs: {
            src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
            title: 'サンプル動画A',
          },
        },
        {
          type: 'paragraph',
          content: [{ type: 'text', text: '最後の段落です。' }],
        },
      ],
    })

    return (
      <Stack>
        <FormControl
          label="ブロック操作"
          helpMessage="macOS は Control+Shift+↑↓、それ以外は Alt+Shift+↑↓ でキャレットのあるブロックを動かします。Cmd+/（Ctrl+/）でブロックメニューが開きます。ブロックの先頭で ← を押すと ⋮⋮ へ移ります。"
        >
          <RichTextEditor
            {...rest}
            value={value}
            loadVideos={loadSampleVideos}
            onChange={setValue}
            onImageUpload={mockImageUpload}
            onImageUploadError={mockImageUploadError}
          />
        </FormControl>
        <div>
          <p>保存内容の表示</p>
          <RichTextViewer content={value} />
        </div>
      </Stack>
    )
  },
}
