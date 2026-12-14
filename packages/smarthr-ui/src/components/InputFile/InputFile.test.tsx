import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { EnvironmentProvider } from '../../hooks/client/useEnvironment'
import { IntlProvider } from '../../intl'
import { Fieldset, FormControl } from '../FormGroup'

import { InputFile } from './InputFile'

import type { ComponentPropsWithRef, ReactNode } from 'react'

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

    it.each([
      ['multiple', true],
      ['multiple.appendable', { appendable: true }],
    ] as const)(
      '%s: 除外したファイルがある場合、FormControlにメッセージが表示され、次の選択で消えること',
      async (_, multiple) => {
        const { input } = renderInputFile({ accept: '.pdf', multiple })

        uploadFiles(input, [pdfFile, msgFile])

        const message = screen.getByText('選択できない形式のファイルを除外しました：test.msg')

        expect(message).toBeInTheDocument()
        // HINT: 除外後の値は正常なため、入力要素はエラー扱いにしない
        expect(input).not.toHaveAttribute('aria-invalid')
        // HINT: aria-describedbyはMutationObserver経由で非同期に反映される
        await waitFor(() => {
          expect(input.getAttribute('aria-describedby')?.split(' ')).toContain(
            message.closest('[id]')?.id,
          )
        })

        uploadFiles(input, [pdfFile])

        expect(
          screen.queryByText('選択できない形式のファイルを除外しました：test.msg'),
        ).not.toBeInTheDocument()
      },
    )

    it('除外したファイルが複数ある場合、ファイル名がすべて表示されること', () => {
      const { input } = renderInputFile({ accept: '.pdf', multiple: true })

      uploadFiles(input, [msgFile, pngFile])

      expect(
        screen.getByText('選択できない形式のファイルを除外しました：test.msg, TEST.PNG'),
      ).toBeInTheDocument()
    })

    it('form.reset()を呼ぶとメッセージが消えること', async () => {
      const { input } = renderInputFile({ accept: '.pdf', multiple: true })

      uploadFiles(input, [msgFile])
      expect(screen.getByText(/選択できない形式のファイルを除外しました/)).toBeInTheDocument()

      input.form?.reset()

      // HINT: resetへの追従はrequestAnimationFrameで次のフレームに行われる
      await waitFor(() => {
        expect(
          screen.queryByText(/選択できない形式のファイルを除外しました/),
        ).not.toBeInTheDocument()
      })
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
  })

  // HINT: acceptに一致せず除外したファイルは、祖先のFormControl/Fieldsetのエラーメッセージ欄に通知される
  describe('FormControl・Fieldset との組み合わせ（除外したファイルの通知）', () => {
    const pdfFile = new File(['pdf'], 'test.pdf', { type: 'application/pdf' })
    const pngFile = new File(['png'], 'test.png', { type: 'image/png' })
    const msgFile = new File(['msg'], 'test.msg', { type: 'application/vnd.ms-outlook' })

    const MESSAGE_REGEX = /選択できない形式のファイルを除外しました/
    const message = (fileName: string) => `選択できない形式のファイルを除外しました：${fileName}`

    const renderWithProviders = (children: ReactNode, locale = 'ja') =>
      render(
        <IntlProvider locale={locale}>
          <EnvironmentProvider>{children}</EnvironmentProvider>
        </IntlProvider>,
      )

    const getInput = (name = 'input file') => screen.getByLabelText<HTMLInputElement>(name)

    it('multiple未指定: 除外した場合、メッセージが表示され、ファイルリストは空になること', () => {
      renderWithProviders(
        <form>
          <FormControl label="input file">
            <InputFile name="test" accept=".pdf" label="input file" />
          </FormControl>
        </form>,
      )

      uploadFiles(getInput(), [msgFile])

      expect(screen.getByText(message('test.msg'))).toBeInTheDocument()
      expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
    })

    it('errorMessagesと併せて表示され、メッセージが消えてもerrorMessagesとaria-invalidは残ること', () => {
      renderWithProviders(
        <form>
          <FormControl errorMessages="ファイルは必須です" label="input file">
            <InputFile name="test" accept=".pdf" multiple label="input file" />
          </FormControl>
        </form>,
      )
      const input = getInput()

      uploadFiles(input, [msgFile])

      expect(screen.getByText('ファイルは必須です')).toBeInTheDocument()
      expect(screen.getByText(message('test.msg'))).toBeInTheDocument()
      expect(input).toHaveAttribute('aria-invalid', 'true')

      uploadFiles(input, [pdfFile])

      expect(screen.getByText('ファイルは必須です')).toBeInTheDocument()
      expect(screen.queryByText(MESSAGE_REGEX)).not.toBeInTheDocument()
      expect(input).toHaveAttribute('aria-invalid', 'true')
    })

    it('InputFileのerror propによるaria-invalidは、メッセージの表示・消去で変わらないこと', async () => {
      renderWithProviders(
        <form>
          <FormControl label="input file">
            <InputFile name="test" accept=".pdf" multiple error label="input file" />
          </FormControl>
        </form>,
      )
      const input = getInput()

      expect(input).toHaveAttribute('aria-invalid', 'true')

      uploadFiles(input, [msgFile])
      await screen.findByText(message('test.msg'))
      expect(input).toHaveAttribute('aria-invalid', 'true')

      uploadFiles(input, [pdfFile])
      await waitFor(() => {
        expect(screen.queryByText(MESSAGE_REGEX)).not.toBeInTheDocument()
      })
      expect(input).toHaveAttribute('aria-invalid', 'true')
    })

    it('続けて除外した場合、メッセージは置き換わり、古いファイル名は残らないこと', () => {
      renderWithProviders(
        <form>
          <FormControl label="input file">
            <InputFile name="test" accept=".pdf" multiple label="input file" />
          </FormControl>
        </form>,
      )
      const input = getInput()

      uploadFiles(input, [msgFile])
      uploadFiles(input, [pngFile])

      expect(screen.getAllByText(MESSAGE_REGEX)).toHaveLength(1)
      expect(screen.getByText(message('test.png'))).toBeInTheDocument()
    })

    it('選択済みのファイルを削除しても、メッセージは消えないこと', async () => {
      renderWithProviders(
        <form>
          <FormControl label="input file">
            <InputFile name="test" accept=".pdf" multiple label="input file" />
          </FormControl>
        </form>,
      )

      uploadFiles(getInput(), [pdfFile, msgFile])
      await userEvent.click(screen.getByRole('button', { name: '削除' }))

      expect(screen.queryByText('test.pdf')).not.toBeInTheDocument()
      expect(screen.getByText(message('test.msg'))).toBeInTheDocument()
    })

    it('onResetでpreventDefault()が呼ばれた場合、form.reset()を呼んでもメッセージは消えないこと', async () => {
      vi.spyOn(window, 'requestAnimationFrame').mockRestore()

      const { container } = renderWithProviders(
        <form onReset={(e) => e.preventDefault()}>
          <FormControl label="input file">
            <InputFile name="test" accept=".pdf" multiple label="input file" />
          </FormControl>
        </form>,
      )

      uploadFiles(getInput(), [pdfFile, msgFile])

      act(() => {
        container.querySelector('form')!.reset()
      })
      await act(async () => {
        await new Promise((resolve) => requestAnimationFrame(resolve))
      })

      expect(screen.getByText('test.pdf')).toBeInTheDocument()
      expect(screen.getByText(message('test.msg'))).toBeInTheDocument()
    })

    it('Fieldset直下の場合、Fieldsetにメッセージが表示されること', () => {
      renderWithProviders(
        <form>
          {/* eslint-disable-next-line smarthr/a11y-input-in-form-control -- FormControlを挟まずFieldsetが直接受け取る経路を検証するため */}
          <Fieldset data-testid="fieldset" legend="添付ファイル">
            <InputFile name="test" accept=".pdf" multiple label="input file" />
          </Fieldset>
        </form>,
      )

      uploadFiles(getInput(), [msgFile])

      expect(
        within(screen.getByTestId('fieldset')).getByText(message('test.msg')),
      ).toBeInTheDocument()
    })

    it('Fieldset > FormControlの場合、FormControlにだけメッセージが表示されること', () => {
      renderWithProviders(
        <form>
          <Fieldset legend="添付ファイル">
            <FormControl data-testid="form-control" label="input file">
              <InputFile name="test" accept=".pdf" multiple label="input file" />
            </FormControl>
          </Fieldset>
        </form>,
      )

      uploadFiles(getInput(), [msgFile])

      expect(screen.getAllByText(MESSAGE_REGEX)).toHaveLength(1)
      expect(
        within(screen.getByTestId('form-control')).getByText(message('test.msg')),
      ).toBeInTheDocument()
    })

    it('1つのFieldsetに複数のInputFileがある場合、互いのメッセージを消さないこと', () => {
      renderWithProviders(
        <form>
          {/* eslint-disable-next-line smarthr/a11y-input-in-form-control -- FormControlを挟まずFieldsetが直接受け取る経路を検証するため */}
          <Fieldset legend="添付ファイル">
            <InputFile name="a" accept=".pdf" multiple label="file a" />
            <InputFile name="b" accept=".png" multiple label="file b" />
          </Fieldset>
        </form>,
      )
      const inputA = getInput('file a')
      const inputB = getInput('file b')

      uploadFiles(inputA, [msgFile])
      // HINT: 別のInputFileでの(除外のない)選択は、もう一方のメッセージを消さない
      uploadFiles(inputB, [pngFile])

      expect(screen.getByText(message('test.msg'))).toBeInTheDocument()

      uploadFiles(inputB, [pdfFile])

      expect(screen.getByText(message('test.msg'))).toBeInTheDocument()
      expect(screen.getByText(message('test.pdf'))).toBeInTheDocument()

      uploadFiles(inputA, [pdfFile])

      expect(screen.queryByText(message('test.msg'))).not.toBeInTheDocument()
      expect(screen.getByText(message('test.pdf'))).toBeInTheDocument()
    })

    it('FormControl・Fieldsetで囲んでいない場合、メッセージは表示されず、除外だけが行われること', () => {
      const onChange = vi.fn()

      renderWithProviders(
        // eslint-disable-next-line smarthr/a11y-input-in-form-control -- FormControl・Fieldsetで囲まない場合の挙動を検証するため
        <InputFile name="test" accept=".pdf" multiple onChange={onChange} label="input file" />,
      )

      uploadFiles(getInput(), [pdfFile, msgFile])

      expect(onChange).toHaveBeenCalledExactlyOnceWith([pdfFile])
      expect(screen.queryByText(MESSAGE_REGEX)).not.toBeInTheDocument()
    })

    it.each([
      ['en-us', 'Files in unsupported formats were excluded: test.msg'],
      // HINT: 翻訳が未登録(空文字)のロケールでは、defaultTextの日本語が表示される
      ['ko', message('test.msg')],
    ])('locale=%s の場合、対応する文言で表示されること', (locale, expected) => {
      renderWithProviders(
        <form>
          <FormControl label="input file">
            <InputFile name="test" accept=".pdf" multiple label="input file" />
          </FormControl>
        </form>,
        locale,
      )

      uploadFiles(getInput(), [msgFile])

      expect(screen.getByText(expected)).toBeInTheDocument()
    })
  })
})
