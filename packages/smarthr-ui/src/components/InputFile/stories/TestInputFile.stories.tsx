import { useState } from 'react'

import { Button } from '../../Button'
import { FormControl } from '../../FormGroup'
import { Heading } from '../../Heading'
import { InformationPanel } from '../../InformationPanel'
import { Stack } from '../../Layout'
import { Groupbox } from '../../Panel'
import { InputFile } from '../InputFile'

import type { Meta } from '@storybook/react-vite'

export default {
  title: 'Components/InputFile/Test',
  component: InputFile,
  render: (args) => (
    <FormControl label="ラベル">
      <InputFile {...args} />
    </FormControl>
  ),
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
