import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { EnvironmentProvider } from '../../hooks/client/useEnvironment'
import { IntlProvider } from '../../intl'
import { FormControl } from '../FormGroup'

import { InputFile } from './InputFile'

import type { ComponentPropsWithRef } from 'react'

// HINT: userEvent.upload()はinput.filesをgetterのみ(setter無し)のプロパティで
// 上書きするため、削除時にDataTransfer経由でinput.filesへ再代入する実装がエラーになる。
// fireEvent.changeのtarget.filesはwritableなデータプロパティとして定義されるため、
// input.filesへの再代入を伴う挙動を検証するテストではこちらを使う
const uploadFiles = (input: HTMLInputElement, files: File[]) => {
  fireEvent.change(input, { target: { files } })
}

const mockFileViewer = vi.fn(() => null)

vi.mock('../FileViewer', () => ({
  FileViewer: (props: unknown) => mockFileViewer(props),
}))

describe('InputFile', () => {
  const file1 = new File(['foo'], 'foo.txt', { type: 'text/plain' })
  const file2 = new File(['bar'], 'bar.txt', { type: 'text/plain' })

  it('ファイル選択時にonChangeが発火すること', async () => {
    const onChange = vi.fn()
    await render(
      <IntlProvider locale="ja">
        <EnvironmentProvider>
          <form>
            <FormControl label="input file">
              <InputFile name="test" onChange={onChange} label="input file" />
            </FormControl>
          </form>
        </EnvironmentProvider>
      </IntlProvider>,
    )
    const input = screen.getByLabelText('input file')
    await userEvent.upload(input, file1)
    expect(onChange).toHaveBeenCalledOnce()
    expect(onChange).toHaveBeenCalledWith([file1])
  })

  it.each([
    ['multiple未指定', undefined],
    ['multiple.appendable', { appendable: true }],
  ] as const)('%s: variantはinput要素の属性として出力されないこと', async (_, multiple) => {
    await render(
      <IntlProvider locale="ja">
        <EnvironmentProvider>
          <form>
            <FormControl label="input file">
              <InputFile name="test" multiple={multiple} variant="tertiary" label="input file" />
            </FormControl>
          </form>
        </EnvironmentProvider>
      </IntlProvider>,
    )
    expect(screen.getByLabelText('input file')).not.toHaveAttribute('variant')
  })

  it('multipleでファイル選択時にonChangeが発火すること', async () => {
    const onChange = vi.fn()
    await render(
      <IntlProvider locale="ja">
        <EnvironmentProvider>
          <form>
            <FormControl label="input file">
              <InputFile name="test" multiple onChange={onChange} label="input file" />
            </FormControl>
          </form>
        </EnvironmentProvider>
      </IntlProvider>,
    )
    const input = screen.getByLabelText('input file')
    await userEvent.upload(input, [file1, file2])
    expect(onChange).toHaveBeenCalledOnce()
    expect(onChange).toHaveBeenCalledWith([file1, file2])
  })

  it('multiple.appendableでファイル選択時にonChangeが発火すること', async () => {
    const onChange = vi.fn()
    await render(
      <IntlProvider locale="ja">
        <form>
          <FormControl label="input file">
            <InputFile
              name="test"
              multiple={{ appendable: true }}
              onChange={onChange}
              label="input file"
            />
          </FormControl>
        </form>
      </IntlProvider>,
    )
    const input = screen.getByLabelText('input file')
    uploadFiles(input, [file1])
    expect(onChange).toHaveBeenCalledOnce()
    expect(onChange).toHaveBeenCalledWith([file1])
  })

  it('ファイル選択後、ファイルリストが表示されること', async () => {
    await render(
      <IntlProvider locale="ja">
        <EnvironmentProvider>
          <form>
            <FormControl label="input file">
              <InputFile name="test" label="input file" />
            </FormControl>
          </form>
        </EnvironmentProvider>
      </IntlProvider>,
    )
    const input = screen.getByLabelText('input file')
    await userEvent.upload(input, file1)
    expect(screen.getByText(file1.name)).toBeInTheDocument()
  })

  it('ファイル選択後、form.reset()を呼ぶとファイルリストが消え、onChangeが空配列で呼ばれること', async () => {
    vi.spyOn(window, 'requestAnimationFrame').mockRestore()

    const onChange = vi.fn()
    const { container } = await render(
      <IntlProvider locale="ja">
        <EnvironmentProvider>
          <form>
            <FormControl label="input file">
              <InputFile name="test" onChange={onChange} label="input file" />
            </FormControl>
          </form>
        </EnvironmentProvider>
      </IntlProvider>,
    )
    const input = screen.getByLabelText('input file')
    await userEvent.upload(input, file1)
    expect(screen.getByText(file1.name)).toBeInTheDocument()

    onChange.mockClear()

    act(() => {
      container.querySelector('form')!.reset()
    })

    // HINT: resetFrame(requestAnimationFrame)での判定が、ネイティブイベントのtarget phaseと
    // Reactの合成イベント(onReset, bubble phase)の実行順序に依存するテストのため、
    // 同期実行する通常モックではなく実際の非同期なrequestAnimationFrameで検証する。
    // ただしjsdom環境ではonResetのディスパッチがtarget phaseと同期的に完結するため、
    // resetFrameをqueueMicrotaskにしてもこのテストは通ってしまう(デグレを検知できない)。
    // 実ブラウザでのみ、ネイティブのbutton[type=reset]操作時にonResetのディスパッチが
    // 1フレーム以上遅延する現象を実機で確認し、requestAnimationFrameでの対応が必要と判断した
    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(resolve))
    })

    expect(screen.queryByText(file1.name)).not.toBeInTheDocument()
    expect(onChange).toHaveBeenCalledExactlyOnceWith([])
  })

  it('multiple.appendableでファイル選択後、form.reset()を呼ぶとファイルリストが消え、onChangeが空配列で呼ばれること', async () => {
    vi.spyOn(window, 'requestAnimationFrame').mockRestore()

    const onChange = vi.fn()
    const { container } = await render(
      <IntlProvider locale="ja">
        <EnvironmentProvider>
          <form>
            <FormControl label="input file">
              <InputFile
                name="test"
                multiple={{ appendable: true }}
                onChange={onChange}
                label="input file"
              />
            </FormControl>
          </form>
        </EnvironmentProvider>
      </IntlProvider>,
    )
    const input = screen.getByLabelText('input file')
    uploadFiles(input, [file1])
    expect(screen.getByText(file1.name)).toBeInTheDocument()

    onChange.mockClear()

    act(() => {
      container.querySelector('form')!.reset()
    })

    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(resolve))
    })

    expect(screen.queryByText(file1.name)).not.toBeInTheDocument()
    expect(onChange).toHaveBeenCalledExactlyOnceWith([])
  })

  it('onResetでpreventDefault()が呼ばれた場合、form.reset()を呼んでもファイルリストが変わらないこと', async () => {
    vi.spyOn(window, 'requestAnimationFrame').mockRestore()

    const onChange = vi.fn()
    const { container } = await render(
      <IntlProvider locale="ja">
        <EnvironmentProvider>
          <form onReset={(e) => e.preventDefault()}>
            <FormControl label="input file">
              <InputFile name="test" onChange={onChange} label="input file" />
            </FormControl>
          </form>
        </EnvironmentProvider>
      </IntlProvider>,
    )
    const input = screen.getByLabelText('input file')
    await userEvent.upload(input, file1)
    expect(screen.getByText(file1.name)).toBeInTheDocument()

    onChange.mockClear()

    act(() => {
      container.querySelector('form')!.reset()
    })

    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(resolve))
    })

    expect(screen.getByText(file1.name)).toBeInTheDocument()
    expect(onChange).not.toHaveBeenCalled()
  })

  it('ファイル選択後、削除するとinputのvalueには存在しないこと', async () => {
    await render(
      <IntlProvider locale="ja">
        <EnvironmentProvider>
          <form>
            <FormControl label="input file">
              <InputFile name="test" label="input file" />
            </FormControl>
          </form>
        </EnvironmentProvider>
      </IntlProvider>,
    )
    const input: HTMLInputElement = screen.getByLabelText('input file')
    uploadFiles(input, [file1])
    expect(input.files).toHaveLength(1)
    const deleteButton = screen.getByRole('button', { name: '削除' })
    await userEvent.click(deleteButton)
    expect(input.files).toHaveLength(0)
  })

  it('multipleで複数ファイル選択後、1つ削除すると削除したもののみinputのvalueには存在しないこと', async () => {
    await render(
      <IntlProvider locale="ja">
        <EnvironmentProvider>
          <form>
            <FormControl label="input file">
              <InputFile name="test" multiple label="input file" />
            </FormControl>
          </form>
        </EnvironmentProvider>
      </IntlProvider>,
    )
    const input: HTMLInputElement = screen.getByLabelText('input file')
    uploadFiles(input, [file1, file2])
    expect(input.files).toHaveLength(2)
    const deleteButton = screen.getAllByRole('button', { name: '削除' })[0]
    await userEvent.click(deleteButton)
    expect(input.files).toHaveLength(1)
  })

  it('ファイル削除後、ファイルリストに存在しないこと', async () => {
    await render(
      <IntlProvider locale="ja">
        <EnvironmentProvider>
          <form>
            <FormControl label="input file">
              <InputFile name="test" label="input file" />
            </FormControl>
          </form>
        </EnvironmentProvider>
      </IntlProvider>,
    )
    const input: HTMLInputElement = screen.getByLabelText('input file')
    uploadFiles(input, [file1])
    expect(screen.getByText(file1.name)).toBeInTheDocument()
    const deleteButton = screen.getByRole('button', { name: '削除' })
    await userEvent.click(deleteButton)
    expect(screen.queryByText(file1.name)).not.toBeInTheDocument()
  })

  describe('defaultExistingFiles', () => {
    const existingFile1 = { name: 'existing1.pdf', url: 'https://example.com/existing1.pdf' }
    const existingFile2 = { name: 'existing2.pdf', url: 'https://example.com/existing2.pdf' }

    it('マウント時点でファイルリストに表示されること', async () => {
      await render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="input file">
              <InputFile name="test" defaultExistingFiles={[existingFile1]} label="input file" />
            </FormControl>
          </form>
        </IntlProvider>,
      )
      expect(screen.getByText(existingFile1.name)).toBeInTheDocument()
    })

    it('新規選択ファイルと同一リストに混在表示され、表示順が既存→新規になること', async () => {
      await render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="input file">
              <InputFile
                name="test"
                multiple
                defaultExistingFiles={[existingFile1]}
                label="input file"
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )
      const input = screen.getByLabelText('input file')
      await userEvent.upload(input, file1)

      const items = screen.getAllByRole('listitem')
      expect(items).toHaveLength(2)
      expect(items[0]).toHaveTextContent(existingFile1.name)
      expect(items[1]).toHaveTextContent(file1.name)
    })

    it('multipleでない場合、ファイルを選択すると既存ファイルが置き換わること', async () => {
      await render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="input file">
              <InputFile name="test" defaultExistingFiles={[existingFile1]} label="input file" />
            </FormControl>
          </form>
        </IntlProvider>,
      )
      const input = screen.getByLabelText('input file')
      await userEvent.upload(input, file1)

      const items = screen.getAllByRole('listitem')
      expect(items).toHaveLength(1)
      expect(items[0]).toHaveTextContent(file1.name)
    })

    it('multipleでない場合、defaultExistingFilesに複数件渡しても1件のみ表示されること', async () => {
      await render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="input file">
              <InputFile
                name="test"
                defaultExistingFiles={[existingFile1, existingFile2]}
                label="input file"
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )
      const items = screen.getAllByRole('listitem')
      expect(items).toHaveLength(1)
      expect(items[0]).toHaveTextContent(existingFile1.name)
    })

    it('削除ボタンをクリックすると一覧から消え、onDeleteExistingFileが正しい引数で呼ばれること', async () => {
      const onDeleteExistingFile = vi.fn()
      await render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="input file">
              <InputFile
                name="test"
                defaultExistingFiles={[existingFile1]}
                onDeleteExistingFile={onDeleteExistingFile}
                label="input file"
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )
      const deleteButton = screen.getByRole('button', { name: '削除' })
      await userEvent.click(deleteButton)

      expect(screen.queryByText(existingFile1.name)).not.toBeInTheDocument()
      expect(onDeleteExistingFile).toHaveBeenCalledOnce()
      expect(onDeleteExistingFile).toHaveBeenCalledWith(existingFile1, 0)
    })

    it('複数件ある場合、2件目を削除しても正しいindexで処理されること', async () => {
      const onDeleteExistingFile = vi.fn()
      await render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="input file">
              <InputFile
                name="test"
                multiple
                defaultExistingFiles={[existingFile1, existingFile2]}
                onDeleteExistingFile={onDeleteExistingFile}
                label="input file"
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )
      const deleteButtons = screen.getAllByRole('button', { name: '削除' })
      await userEvent.click(deleteButtons[1])

      expect(screen.queryByText(existingFile1.name)).toBeInTheDocument()
      expect(screen.queryByText(existingFile2.name)).not.toBeInTheDocument()
      expect(onDeleteExistingFile).toHaveBeenCalledOnce()
      expect(onDeleteExistingFile).toHaveBeenCalledWith(existingFile2, 1)
    })

    it('削除してもonChangeが呼ばれないこと', async () => {
      const onChange = vi.fn()
      await render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="input file">
              <InputFile
                name="test"
                defaultExistingFiles={[existingFile1]}
                onChange={onChange}
                label="input file"
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )
      const deleteButton = screen.getByRole('button', { name: '削除' })
      await userEvent.click(deleteButton)

      expect(onChange).not.toHaveBeenCalled()
    })

    it('hasFileList={false}の場合、リストが表示されないこと', async () => {
      await render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="input file">
              <InputFile
                name="test"
                hasFileList={false}
                defaultExistingFiles={[existingFile1]}
                label="input file"
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )
      expect(screen.queryByText(existingFile1.name)).not.toBeInTheDocument()
    })

    it('multiple={{ appendable: true }}でも表示・削除が機能すること', async () => {
      const onDeleteExistingFile = vi.fn()
      await render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="input file">
              <InputFile
                name="test"
                multiple={{ appendable: true }}
                defaultExistingFiles={[existingFile1]}
                onDeleteExistingFile={onDeleteExistingFile}
                label="input file"
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )
      expect(screen.getByText(existingFile1.name)).toBeInTheDocument()

      const deleteButton = screen.getByRole('button', { name: '削除' })
      await userEvent.click(deleteButton)

      expect(screen.queryByText(existingFile1.name)).not.toBeInTheDocument()
      expect(onDeleteExistingFile).toHaveBeenCalledWith(existingFile1, 0)
    })

    it('previewable指定時、contentType未指定の項目はダウンロードリンクとして表示されること', async () => {
      await render(
        <IntlProvider locale="ja">
          <EnvironmentProvider>
            <form>
              <FormControl label="input file">
                <InputFile
                  name="test"
                  previewable
                  defaultExistingFiles={[existingFile1]}
                  label="input file"
                />
              </FormControl>
            </form>
          </EnvironmentProvider>
        </IntlProvider>,
      )
      const link = screen.getByRole('link', {
        name: new RegExp(`${existingFile1.name}をダウンロード`),
      })
      expect(link).toHaveAttribute('href', existingFile1.url)
    })

    it('クロスオリジンのURLの場合、ダウンロードリンクにtarget="_blank"が設定されること', async () => {
      await render(
        <IntlProvider locale="ja">
          <EnvironmentProvider>
            <form>
              <FormControl label="input file">
                <InputFile
                  name="test"
                  previewable
                  defaultExistingFiles={[existingFile1]}
                  label="input file"
                />
              </FormControl>
            </form>
          </EnvironmentProvider>
        </IntlProvider>,
      )
      const link = screen.getByRole('link', {
        name: new RegExp(`${existingFile1.name}をダウンロード`),
      })
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    })

    it('同一オリジンのURLの場合、ダウンロードリンクにtarget属性が設定されないこと', async () => {
      const sameOriginFile = { name: 'same-origin.pdf', url: '/fixtures/sample.pdf' }
      await render(
        <IntlProvider locale="ja">
          <EnvironmentProvider>
            <form>
              <FormControl label="input file">
                <InputFile
                  name="test"
                  previewable
                  defaultExistingFiles={[sameOriginFile]}
                  label="input file"
                />
              </FormControl>
            </form>
          </EnvironmentProvider>
        </IntlProvider>,
      )
      const link = screen.getByRole('link', {
        name: new RegExp(`${sameOriginFile.name}をダウンロード`),
      })
      expect(link).not.toHaveAttribute('target')
    })

    it('data URLの場合、ダウンロードリンクにtarget属性が設定されないこと', async () => {
      const dataUrlFile = { name: 'data-url.txt', url: 'data:text/plain,hello' }
      await render(
        <IntlProvider locale="ja">
          <EnvironmentProvider>
            <form>
              <FormControl label="input file">
                <InputFile
                  name="test"
                  previewable
                  defaultExistingFiles={[dataUrlFile]}
                  label="input file"
                />
              </FormControl>
            </form>
          </EnvironmentProvider>
        </IntlProvider>,
      )
      const link = screen.getByRole('link', {
        name: new RegExp(`${dataUrlFile.name}をダウンロード`),
      })
      expect(link).not.toHaveAttribute('target')
    })

    it('previewable指定時、contentTypeがimageの項目はプレビューボタンとして表示されること', async () => {
      const imageFile = {
        name: 'image.png',
        url: 'https://example.com/image.png',
        contentType: 'image/png',
      }
      await render(
        <IntlProvider locale="ja">
          <EnvironmentProvider>
            <form>
              <FormControl label="input file">
                <InputFile
                  name="test"
                  previewable
                  defaultExistingFiles={[imageFile]}
                  label="input file"
                />
              </FormControl>
            </form>
          </EnvironmentProvider>
        </IntlProvider>,
      )
      expect(
        screen.getByRole('button', { name: new RegExp(`${imageFile.name}のプレビューを開く`) }),
      ).toBeInTheDocument()
    })

    it('previewable.onPasswordを指定した場合、プレビューを開くとFileViewerにそのまま渡されること', async () => {
      const pdfFile = {
        name: 'document.pdf',
        url: 'https://example.com/document.pdf',
        contentType: 'application/pdf',
      }
      const onPassword = vi.fn()

      await render(
        <IntlProvider locale="ja">
          <EnvironmentProvider>
            <form>
              <FormControl label="input file">
                <InputFile
                  name="test"
                  previewable={{ onPassword }}
                  defaultExistingFiles={[pdfFile]}
                  label="input file"
                />
              </FormControl>
            </form>
          </EnvironmentProvider>
        </IntlProvider>,
      )

      await userEvent.click(
        screen.getByRole('button', { name: new RegExp(`${pdfFile.name}のプレビューを開く`) }),
      )

      expect(mockFileViewer).toHaveBeenCalledWith(expect.objectContaining({ onPassword }))
    })
  })

  // HINT: input[accept]はドラッグ&ドロップには適用されないため、コンポーネント側で絞り込む。
  // jsdomではネイティブのドロップを再現できないため、ドロップ後に発火するchangeイベントで検証する
  describe('accept によるファイル種別の制限', () => {
    const pdfFile = new File(['pdf'], 'test.pdf', { type: 'application/pdf' })
    const pngFile = new File(['png'], 'TEST.PNG', { type: 'image/png' })
    const msgFile = new File(['msg'], 'test.msg', { type: 'application/vnd.ms-outlook' })

    const renderInputFile = (props: Partial<ComponentPropsWithRef<typeof InputFile>>) => {
      const onChange = vi.fn()

      render(
        <IntlProvider locale="ja">
          <EnvironmentProvider>
            <form>
              <FormControl label="input file">
                <InputFile {...props} name="test" onChange={onChange} label="input file" />
              </FormControl>
            </form>
          </EnvironmentProvider>
        </IntlProvider>,
      )

      return { onChange, input: screen.getByLabelText<HTMLInputElement>('input file') }
    }

    it('accept属性がinput要素に出力されること', () => {
      const { input } = renderInputFile({ accept: '.pdf' })

      expect(input).toHaveAttribute('accept', '.pdf')
    })

    it.each([
      ['multiple未指定', undefined],
      ['multiple', true],
    ] as const)(
      '%s: acceptに一致しないファイルはonChange・ファイルリスト・input.filesから除外されること',
      (_, multiple) => {
        const { onChange, input } = renderInputFile({ accept: '.pdf', multiple })

        uploadFiles(input, multiple ? [pdfFile, msgFile] : [msgFile])

        const expected = multiple ? [pdfFile] : []

        expect(onChange).toHaveBeenCalledOnce()
        expect(onChange).toHaveBeenCalledWith(expected)
        expect(Array.from(input.files ?? [])).toEqual(expected)
        expect(screen.queryByText('test.msg')).not.toBeInTheDocument()
      },
    )

    it('acceptに一致するファイルのみの場合、そのままonChangeに渡されること', () => {
      const { onChange, input } = renderInputFile({ accept: '.pdf', multiple: true })

      uploadFiles(input, [pdfFile])

      expect(onChange).toHaveBeenCalledWith([pdfFile])
      expect(screen.getByText('test.pdf')).toBeInTheDocument()
    })

    it('MIMEタイプの大分類・カンマ区切り・大文字小文字の違いを解釈すること', () => {
      const { onChange, input } = renderInputFile({ accept: 'IMAGE/*, .pdf', multiple: true })

      uploadFiles(input, [pdfFile, pngFile, msgFile])

      expect(onChange).toHaveBeenCalledWith([pdfFile, pngFile])
    })

    it('accept未指定の場合、すべてのファイルがonChangeに渡されること', () => {
      const { onChange, input } = renderInputFile({ multiple: true })

      uploadFiles(input, [pdfFile, msgFile])

      expect(onChange).toHaveBeenCalledWith([pdfFile, msgFile])
    })

    it('multiple.appendable: acceptに一致するファイルだけが選択済みのファイルに結合されること', () => {
      const { onChange, input } = renderInputFile({
        accept: '.pdf',
        multiple: { appendable: true },
      })

      uploadFiles(input, [pdfFile])
      uploadFiles(input, [msgFile])

      expect(onChange).toHaveBeenLastCalledWith([pdfFile])
      expect(Array.from(input.files ?? [])).toEqual([pdfFile])
      expect(screen.queryByText('test.msg')).not.toBeInTheDocument()
    })

    describe('除外したファイルの通知', () => {
      const MESSAGE = '対応していない形式のファイル1件を選択から外しました。'
      const patterns = [
        ['multiple未指定', undefined],
        ['multiple', true],
        ['multiple.appendable', { appendable: true }],
      ] as const
      const queryNotice = () => document.querySelector<HTMLElement>('.smarthr-ui-NotificationBar')

      it.each(patterns)(
        '%s: 除外した件数が通知され、閉じるボタンで消えて入力要素にフォーカスが戻ること',
        async (_, multiple) => {
          const { input } = renderInputFile({ accept: '.pdf', multiple })

          uploadFiles(input, [msgFile])

          expect(screen.getByText(MESSAGE)).toBeInTheDocument()
          expect(input).not.toHaveAttribute('aria-invalid')

          await userEvent.click(screen.getByRole('button', { name: '閉じる' }))

          expect(queryNotice()).not.toBeInTheDocument()
          expect(input).toHaveFocus()
        },
      )

      it.each(patterns)('%s: 次に選択したファイルに除外がなければ消えること', (_, multiple) => {
        const { input } = renderInputFile({ accept: '.pdf', multiple })

        uploadFiles(input, [msgFile])
        expect(queryNotice()).toBeInTheDocument()

        uploadFiles(input, [pdfFile])
        expect(queryNotice()).not.toBeInTheDocument()
      })

      it.each(patterns.slice(0, 2))(
        '%s: すべてのファイルが除外された場合も、ネイティブのinputと同じく選択が置き換わり、空になること',
        (_, multiple) => {
          const { onChange, input } = renderInputFile({ accept: '.pdf', multiple })

          uploadFiles(input, [pdfFile])
          uploadFiles(input, [msgFile])

          expect(onChange).toHaveBeenLastCalledWith([])
          expect(input.files).toHaveLength(0)
          expect(screen.queryByText('test.pdf')).not.toBeInTheDocument()
          expect(screen.getByText(MESSAGE)).toBeInTheDocument()
        },
      )

      it('multiple.appendable: すべてのファイルが除外された場合、選択済みのファイルに何も追加されないこと', () => {
        const { onChange, input } = renderInputFile({
          accept: '.pdf',
          multiple: { appendable: true },
        })

        uploadFiles(input, [pdfFile])
        uploadFiles(input, [msgFile])

        expect(onChange).toHaveBeenLastCalledWith([pdfFile])
        expect(Array.from(input.files ?? [])).toEqual([pdfFile])
        expect(screen.getByText('test.pdf')).toBeInTheDocument()
        expect(screen.getByText(MESSAGE)).toBeInTheDocument()
      })

      it.each(patterns)('%s: form.reset()で消えること', async (_, multiple) => {
        const { input } = renderInputFile({ accept: '.pdf', multiple })

        uploadFiles(input, [msgFile])
        input.form?.reset()

        await waitFor(() => expect(queryNotice()).not.toBeInTheDocument())
      })

      it('複数のファイルを除外した場合、件数がまとめて通知されること', () => {
        const { input } = renderInputFile({ accept: '.pdf', multiple: true })

        uploadFiles(input, [pdfFile, msgFile, pngFile])

        expect(
          screen.getByText('対応していない形式のファイル2件を選択から外しました。'),
        ).toBeInTheDocument()
      })

      it.each([
        [1, '1 unsupported file was removed from your selection.'],
        [2, '2 unsupported files were removed from your selection.'],
      ])('en-us: %i件の場合、件数に応じた英語の文言で表示されること', (count, message) => {
        render(
          <IntlProvider locale="en-us">
            <form>
              <FormControl label="input file">
                <InputFile name="test" accept=".pdf" multiple label="input file" />
              </FormControl>
            </form>
          </IntlProvider>,
        )

        uploadFiles(screen.getByLabelText('input file'), Array(count).fill(msgFile))

        expect(screen.getByText(message)).toBeInTheDocument()
      })

      it('同じファイルが続けて除外された場合も、再度読み上げられるよう通知が作り直されること', () => {
        const { input } = renderInputFile({ accept: '.pdf' })

        uploadFiles(input, [msgFile])
        const before = queryNotice()

        uploadFiles(input, [msgFile])

        expect(queryNotice()).toBeInTheDocument()
        expect(queryNotice()).not.toBe(before)
      })

      it('aria-describedbyは、利用側の指定・FormControlのメッセージ・通知のすべてに関連付けられ、閉じると通知の分だけ外れること', async () => {
        render(
          <IntlProvider locale="ja">
            <form>
              <FormControl label="input file" helpMessage="PDFのみ">
                <InputFile name="test" accept=".pdf" aria-describedby="external" label="選択" />
              </FormControl>
            </form>
          </IntlProvider>,
        )
        const input = document.querySelector<HTMLInputElement>('input[type="file"]')!
        const helpId = screen.getByText('PDFのみ').id
        const getTokens = () => input.getAttribute('aria-describedby')?.split(' ').sort()

        uploadFiles(input, [msgFile])

        const messageId = screen.getByText(MESSAGE).id

        await waitFor(() => expect(getTokens()).toEqual(['external', helpId, messageId].sort()))

        await userEvent.click(screen.getByRole('button', { name: '閉じる' }))

        await waitFor(() => expect(getTokens()).toEqual(['external', helpId].sort()))
      })
    })
  })
})
