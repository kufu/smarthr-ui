import { useState } from 'react'

import { Button } from '../../Button'
import { FormControl } from '../../FormGroup'
import { Heading } from '../../Heading'
import { InformationPanel } from '../../InformationPanel'
import { Cluster, Stack } from '../../Layout'
import { Groupbox } from '../../Panel'
import { InputFile } from '../InputFile'

import type { Meta } from '@storybook/react-vite'

export default {
  title: 'Components/InputFile/Test',
  component: InputFile,
  render: (args) => <InputFile {...args} />,
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  tags: ['!autodocs'],
} satisfies Meta<typeof InputFile>

export const ManualTest1 = () => {
  const [result, setResult] = useState<string>('')
  return (
    <Stack>
      <InformationPanel heading="multipleかつsubmitのテスト">
        <ol className="shr-ms-1.5">
          <li>「ファイルを選択」ボタンを押して、複数のファイルを選択してください。</li>
          <li>「送信」ボタンを押してください。</li>
          <li>送信結果に選択したファイル名が表示されていることを確認してください。</li>
          <li>ファイルを1つ削除してください。</li>
          <li>「送信」ボタンを押してください。</li>
          <li>送信結果に削除したファイル名が表示されていないことを確認してください。</li>
        </ol>
      </InformationPanel>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          setResult(
            data
              .getAll('files')
              .map((file) => (file instanceof File ? file.name : ''))
              .join('\n'),
          )
        }}
      >
        <Stack>
          <FormControl label="ファイル">
            <InputFile name="files" multiple hasFileList label="ファイルを選択" />
          </FormControl>
          <Button type="submit">送信</Button>
        </Stack>
      </form>
      <Heading>送信結果</Heading>
      <Groupbox>
        <output className="shr-whitespace-pre">{result}</output>
      </Groupbox>
    </Stack>
  )
}

export const ManualTest2 = () => {
  const [result, setResult] = useState<string>('')
  return (
    <Stack>
      <InformationPanel heading="multiple.appendableかつsubmitのテスト">
        <ol className="shr-ms-1.5">
          <li>「ファイルを選択」ボタンを押して、複数のファイルを選択してください。</li>
          <li>「送信」ボタンを押してください。</li>
          <li>再度「ファイルを選択」ボタンを押して、複数のファイルを選択してください。</li>
          <li>「送信」ボタンを押してください。</li>
          <li>送信結果に選択したファイル名が追加されていることを確認してください。</li>
          <li>ファイルを1つ削除してください。</li>
          <li>「送信」ボタンを押してください。</li>
          <li>送信結果に削除したファイル名が表示されていないことを確認してください。</li>
        </ol>
      </InformationPanel>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          setResult(
            data
              .getAll('files')
              .map((file) => (file instanceof File ? file.name : ''))
              .join('\n'),
          )
        }}
      >
        <Stack>
          <FormControl label="ファイル">
            <InputFile
              name="files"
              multiple={{ appendable: true }}
              hasFileList
              label="ファイルを選択"
            />
          </FormControl>
          <Button type="submit">送信</Button>
        </Stack>
      </form>
      <Heading>送信結果</Heading>
      <Groupbox>
        <output className="shr-whitespace-pre">{result}</output>
      </Groupbox>
    </Stack>
  )
}

export const ManualTest3 = () => {
  const [value, setValue] = useState<File[]>([])
  return (
    <Stack>
      <InformationPanel heading="multipleかつonChangeのテスト">
        <ol className="shr-ms-1.5">
          <li>「ファイルを選択」ボタンを押して、複数のファイルを選択してください。</li>
          <li>送信結果に選択したファイル名が追加されていることを確認してください。</li>
          <li>ファイルを1つ削除してください。</li>
          <li>送信結果に削除したファイル名が表示されていないことを確認してください。</li>
        </ol>
      </InformationPanel>
      <form
        onSubmit={(e) => {
          e.preventDefault()
        }}
      >
        <FormControl label="ファイル">
          <InputFile
            name="files"
            multiple
            hasFileList
            onChange={(files) => {
              setValue(files)
            }}
            label="ファイルを選択"
          />
        </FormControl>
      </form>
      <Heading>onChange</Heading>
      <Groupbox>
        <output className="shr-whitespace-pre">{value.map((file) => file.name).join('\n')}</output>
      </Groupbox>
    </Stack>
  )
}

export const ManualTest4 = () => {
  const [value, setValue] = useState<File[]>([])
  return (
    <Stack>
      <InformationPanel heading="multiple.appendableかつonChangeのテスト">
        <ol className="shr-ms-1.5">
          <li>「ファイルを選択」ボタンを押して、複数のファイルを選択してください。</li>
          <li>送信結果に選択したファイル名が追加されていることを確認してください。</li>
          <li>再度「ファイルを選択」ボタンを押して、複数のファイルを選択してください。</li>
          <li>ファイルを1つ削除してください。</li>
          <li>送信結果に削除したファイル名が表示されていないことを確認してください。</li>
          <li>消したファイルを再度選択してください。</li>
          <li>送信結果に再度選択したファイル名が追加されていることを確認してください。</li>
        </ol>
      </InformationPanel>
      <form
        onSubmit={(e) => {
          e.preventDefault()
        }}
      >
        <FormControl label="ファイル">
          <InputFile
            name="files"
            multiple={{ appendable: true }}
            hasFileList
            onChange={(files) => {
              setValue(files)
            }}
            label="ファイルを選択"
          />
        </FormControl>
      </form>
      <Heading>onChange</Heading>
      <Groupbox>
        <output className="shr-whitespace-pre">{value.map((file) => file.name).join('\n')}</output>
      </Groupbox>
    </Stack>
  )
}

export const ManualTestAccept = () => {
  const [result, setResult] = useState<string>('')
  const [changed, setChanged] = useState<Record<string, File[]>>({})

  return (
    <Stack>
      <InformationPanel heading="acceptかつドラッグ&ドロップのテスト">
        <p>
          画像（.jpg / .jpeg / .png）と PDF（.pdf）だけを許可しています。 それ以外の形式（.csv、.txt
          など）のファイルも用意してから確認してください。
        </p>
        <ol className="shr-ms-1.5">
          <li>
            許可していない形式のファイルを、それぞれの「ファイルを選択」にドラッグ&ドロップしてください。
          </li>
          <li>
            ファイルリストに追加されず、警告アイコン付きで「選択できない形式のファイルを除外しました：（ファイル名）」と表示されることを確認してください。
          </li>
          <li>ファイル選択ボタンが赤枠（エラー表示）にならないことを確認してください。</li>
          <li>
            「multiple」「multiple.appendable」に、許可している形式と許可していない形式のファイルをまとめてドラッグ&ドロップしてください。
          </li>
          <li>
            許可している形式のファイルだけがファイルリストに追加され、除外したファイルの名前がメッセージに表示されることを確認してください。
          </li>
          <li>
            「onChange」に、許可している形式のファイル名だけが表示されていることを確認してください。
          </li>
          <li>「送信」ボタンを押してください。</li>
          <li>送信結果に、除外したファイルの名前が含まれていないことを確認してください。</li>
          <li>許可している形式のファイルだけを、ドラッグ&ドロップしてください。</li>
          <li>メッセージが消えることを確認してください。</li>
          <li>
            もう一度、許可していない形式のファイルをドラッグ&ドロップしてメッセージを表示させ、「リセット」ボタンを押してください。
          </li>
          <li>ファイルリストとメッセージが消えることを確認してください。</li>
        </ol>
      </InformationPanel>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          setResult(
            ['single', 'multiple', 'appendable']
              .map(
                (name) =>
                  `${name}: ${data
                    .getAll(name)
                    .map((file) => (file instanceof File ? file.name : ''))
                    .filter(Boolean)
                    .join(', ')}`,
              )
              .join('\n'),
          )
        }}
        onReset={() => {
          setResult('')
        }}
      >
        <Stack align="flex-start">
          <FormControl label="multiple 未指定">
            <InputFile
              name="single"
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={(files) => {
                setChanged((current) => ({ ...current, single: files }))
              }}
              label="ファイルを選択"
            />
          </FormControl>
          <FormControl label="multiple">
            <InputFile
              name="multiple"
              accept=".jpg,.jpeg,.png,.pdf"
              multiple
              onChange={(files) => {
                setChanged((current) => ({ ...current, multiple: files }))
              }}
              label="ファイルを選択"
            />
          </FormControl>
          <FormControl label="multiple.appendable">
            <InputFile
              name="appendable"
              accept=".jpg,.jpeg,.png,.pdf"
              multiple={{ appendable: true }}
              onChange={(files) => {
                setChanged((current) => ({ ...current, appendable: files }))
              }}
              label="ファイルを選択"
            />
          </FormControl>
          <Cluster>
            <Button type="submit">送信</Button>
            <Button type="reset">リセット</Button>
          </Cluster>
        </Stack>
      </form>
      <Heading>onChange</Heading>
      <Groupbox>
        <output className="shr-whitespace-pre">
          {['single', 'multiple', 'appendable']
            .map((name) => `${name}: ${(changed[name] ?? []).map((file) => file.name).join(', ')}`)
            .join('\n')}
        </output>
      </Groupbox>
      <Heading>送信結果</Heading>
      <Groupbox>
        <output className="shr-whitespace-pre">{result}</output>
      </Groupbox>
    </Stack>
  )
}
