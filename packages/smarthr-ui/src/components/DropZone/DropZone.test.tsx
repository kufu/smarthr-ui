import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { IntlProvider } from '../../intl'
import { FormControl } from '../FormGroup'

import { DropZone } from './DropZone'

const createFileList = (files: File[]): FileList => {
  const fileList = {
    length: files.length,
    item: (index: number) => files[index] ?? null,
    [Symbol.iterator]: function* () {
      yield* files
    },
  }
  files.forEach((file, index) => {
    Object.defineProperty(fileList, index, {
      value: file,
      enumerable: true,
    })
  })
  return fileList as FileList
}

// jsdom は input.files への FileList 代入をサポートしないため、セッターをスタブする
const stubInputFilesSetter = (
  setter: (this: HTMLInputElement, files: FileList) => void = vi.fn(),
) => {
  const original = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'files')!
  beforeEach(() => {
    Object.defineProperty(HTMLInputElement.prototype, 'files', {
      ...original,
      set: setter,
    })
  })
  afterEach(() => {
    Object.defineProperty(HTMLInputElement.prototype, 'files', original)
  })
}

describe('DropZone', () => {
  describe('onSelectFiles', () => {
    describe('ファイルをドロップした場合', () => {
      stubInputFilesSetter()

      it('onSelectFiles が発火する', () => {
        const onSelectFiles = vi.fn()
        const { container } = render(
          <IntlProvider locale="ja">
            <DropZone name="test_file" onSelectFiles={onSelectFiles}>
              ファイルをドロップ
            </DropZone>
          </IntlProvider>,
        )

        const dropZone = container.querySelector('.smarthr-ui-DropZone')
        if (!dropZone) throw new Error('DropZone not found')

        const file = new File(['content'], 'test.txt', { type: 'text/plain' })
        const fileList = createFileList([file])
        const dataTransfer = {
          files: fileList,
          types: ['Files'],
        }

        fireEvent.drop(dropZone, { dataTransfer })

        expect(onSelectFiles).toHaveBeenCalledTimes(1)
        expect(onSelectFiles).toHaveBeenCalledWith(
          expect.anything(),
          expect.objectContaining({
            length: 1,
          }),
        )
      })
    })

    describe('テキストをドロップした場合', () => {
      it('onSelectFiles が発火しない', () => {
        const onSelectFiles = vi.fn()
        const { container } = render(
          <IntlProvider locale="ja">
            <DropZone name="test_file" onSelectFiles={onSelectFiles}>
              ファイルをドロップ
            </DropZone>
          </IntlProvider>,
        )

        const dropZone = container.querySelector('.smarthr-ui-DropZone')
        if (!dropZone) throw new Error('DropZone not found')

        const fileList = createFileList([])
        const dataTransfer = {
          files: fileList,
          types: ['text/plain'],
        }

        fireEvent.drop(dropZone, { dataTransfer })

        expect(onSelectFiles).not.toHaveBeenCalled()
      })
    })

    describe('URLをドロップした場合', () => {
      it('onSelectFiles が発火しない', () => {
        const onSelectFiles = vi.fn()
        const { container } = render(
          <IntlProvider locale="ja">
            <DropZone name="test_file" onSelectFiles={onSelectFiles}>
              ファイルをドロップ
            </DropZone>
          </IntlProvider>,
        )

        const dropZone = container.querySelector('.smarthr-ui-DropZone')
        if (!dropZone) throw new Error('DropZone not found')

        const fileList = createFileList([])
        const dataTransfer = {
          files: fileList,
          types: ['text/uri-list'],
        }

        fireEvent.drop(dropZone, { dataTransfer })

        expect(onSelectFiles).not.toHaveBeenCalled()
      })
    })

    describe('ボタンクリックでファイルを選択した場合', () => {
      it('onSelectFiles が発火する', async () => {
        const onSelectFiles = vi.fn()
        render(
          <IntlProvider locale="ja">
            <DropZone name="test_file" onSelectFiles={onSelectFiles}>
              ファイルをドロップ
            </DropZone>
          </IntlProvider>,
        )

        const input = document.querySelector<HTMLInputElement>('input[type="file"]')
        if (!input) throw new Error('Input not found')

        const file = new File(['content'], 'test.txt', { type: 'text/plain' })
        await userEvent.upload(input, file)

        expect(onSelectFiles).toHaveBeenCalledTimes(1)
        expect(onSelectFiles).toHaveBeenCalledWith(
          expect.anything(),
          expect.objectContaining({
            length: 1,
          }),
        )
      })
    })
  })

  describe('accept によるファイル種別の制限', () => {
    stubInputFilesSetter()

    // jsdom は DataTransfer をサポートしないため、フィルタ後の FileList 生成用にスタブに差し替える
    beforeEach(() => {
      vi.stubGlobal(
        'DataTransfer',
        class {
          files: File[] = []
          items = { add: (file: File) => this.files.push(file) }
        },
      )
    })
    afterEach(() => {
      vi.unstubAllGlobals()
    })

    it('ドラッグ&ドロップで accept に一致しないファイルは onSelectFiles に渡されない', () => {
      const onSelectFiles = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <DropZone name="test_file" accept=".pdf" onSelectFiles={onSelectFiles}>
            ファイルをドロップ
          </DropZone>
        </IntlProvider>,
      )

      const dropZone = container.querySelector('.smarthr-ui-DropZone')
      if (!dropZone) throw new Error('DropZone not found')

      const invalidFile = new File(['content'], 'test.msg', {
        type: 'application/vnd.ms-outlook',
      })
      const dataTransfer = {
        files: createFileList([invalidFile]),
        types: ['Files'],
      }

      fireEvent.drop(dropZone, { dataTransfer })

      expect(onSelectFiles).toHaveBeenCalledTimes(1)
      expect(onSelectFiles).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ length: 0 }),
      )
    })

    it('ドラッグ&ドロップで accept に一致する拡張子のファイルは onSelectFiles に渡される', () => {
      const onSelectFiles = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <DropZone name="test_file" accept=".pdf" onSelectFiles={onSelectFiles}>
            ファイルをドロップ
          </DropZone>
        </IntlProvider>,
      )

      const dropZone = container.querySelector('.smarthr-ui-DropZone')
      if (!dropZone) throw new Error('DropZone not found')

      const validFile = new File(['content'], 'test.pdf', { type: 'application/pdf' })
      const dataTransfer = {
        files: createFileList([validFile]),
        types: ['Files'],
      }

      fireEvent.drop(dropZone, { dataTransfer })

      expect(onSelectFiles).toHaveBeenCalledTimes(1)
      expect(onSelectFiles).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ length: 1 }),
      )
    })

    it('ドラッグ&ドロップで accept に一致する MIME タイプの大分類(image/*)のファイルのみ onSelectFiles に渡される', () => {
      const onSelectFiles = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <DropZone name="test_file" accept="image/*" onSelectFiles={onSelectFiles}>
            ファイルをドロップ
          </DropZone>
        </IntlProvider>,
      )

      const dropZone = container.querySelector('.smarthr-ui-DropZone')
      if (!dropZone) throw new Error('DropZone not found')

      const imageFile = new File(['content'], 'test.png', { type: 'image/png' })
      const textFile = new File(['content'], 'test.txt', { type: 'text/plain' })
      const dataTransfer = {
        files: createFileList([imageFile, textFile]),
        types: ['Files'],
      }

      fireEvent.drop(dropZone, { dataTransfer })

      expect(onSelectFiles).toHaveBeenCalledTimes(1)
      expect(onSelectFiles).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ length: 1 }),
      )
    })

    it('ドラッグ&ドロップで accept に一致する MIME タイプ完全一致(image/png)のファイルのみ onSelectFiles に渡される', () => {
      const onSelectFiles = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <DropZone name="test_file" accept="image/png" onSelectFiles={onSelectFiles}>
            ファイルをドロップ
          </DropZone>
        </IntlProvider>,
      )

      const dropZone = container.querySelector('.smarthr-ui-DropZone')
      if (!dropZone) throw new Error('DropZone not found')

      const pngFile = new File(['content'], 'test.png', { type: 'image/png' })
      const jpegFile = new File(['content'], 'test.jpg', { type: 'image/jpeg' })
      const dataTransfer = {
        files: createFileList([pngFile, jpegFile]),
        types: ['Files'],
      }

      fireEvent.drop(dropZone, { dataTransfer })

      expect(onSelectFiles).toHaveBeenCalledTimes(1)
      expect(onSelectFiles).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ length: 1 }),
      )
    })

    it('accept・ファイルの拡張子・MIME タイプの大文字小文字が異なっていても一致する', () => {
      const onSelectFiles = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <DropZone name="test_file" accept=".PDF,IMAGE/PNG" onSelectFiles={onSelectFiles}>
            ファイルをドロップ
          </DropZone>
        </IntlProvider>,
      )

      const dropZone = container.querySelector('.smarthr-ui-DropZone')
      if (!dropZone) throw new Error('DropZone not found')

      const pdfFile = new File(['content'], 'test.PDF', { type: 'application/pdf' })
      const pngFile = new File(['content'], 'test.png', { type: 'image/png' })
      const dataTransfer = {
        files: createFileList([pdfFile, pngFile]),
        types: ['Files'],
      }

      fireEvent.drop(dropZone, { dataTransfer })

      expect(onSelectFiles).toHaveBeenCalledTimes(1)
      expect(onSelectFiles).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ length: 2 }),
      )
    })

    it('カンマ区切りで複数パターンを指定した場合、いずれかに一致するファイルが onSelectFiles に渡される', () => {
      const onSelectFiles = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <DropZone name="test_file" accept=".pdf,image/*" onSelectFiles={onSelectFiles}>
            ファイルをドロップ
          </DropZone>
        </IntlProvider>,
      )

      const dropZone = container.querySelector('.smarthr-ui-DropZone')
      if (!dropZone) throw new Error('DropZone not found')

      const pdfFile = new File(['content'], 'test.pdf', { type: 'application/pdf' })
      const imageFile = new File(['content'], 'test.png', { type: 'image/png' })
      const textFile = new File(['content'], 'test.txt', { type: 'text/plain' })
      const dataTransfer = {
        files: createFileList([pdfFile, imageFile, textFile]),
        types: ['Files'],
      }

      fireEvent.drop(dropZone, { dataTransfer })

      expect(onSelectFiles).toHaveBeenCalledTimes(1)
      expect(onSelectFiles).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ length: 2 }),
      )
    })
  })

  describe('multiple={{ appendable: true }} の場合', () => {
    const filesSetter = vi.fn()
    stubInputFilesSetter(filesSetter)

    // jsdom は DataTransfer をサポートしないため、追加されたファイルを配列で返すスタブに差し替える
    beforeEach(() => {
      filesSetter.mockReset()
      vi.stubGlobal(
        'DataTransfer',
        class {
          files: File[] = []
          items = { add: (file: File) => this.files.push(file) }
        },
      )
    })
    afterEach(() => {
      vi.unstubAllGlobals()
    })

    const existingFile = new File(['existing'], 'existing.txt', { type: 'text/plain' })
    const newFile = new File(['new'], 'new.txt', { type: 'text/plain' })

    const renderAppendable = (files: File[], onSelectFiles = vi.fn()) =>
      render(
        <IntlProvider locale="ja">
          <DropZone
            name="test_file"
            multiple={{ appendable: true }}
            files={files}
            onSelectFiles={onSelectFiles}
          >
            ファイルをドロップ
          </DropZone>
        </IntlProvider>,
      )

    it('ドロップしたファイルを選択済みのファイルに結合して onSelectFiles に渡す', () => {
      const onSelectFiles = vi.fn()
      const { container } = renderAppendable([existingFile], onSelectFiles)

      const dropZone = container.querySelector('.smarthr-ui-DropZone')
      if (!dropZone) throw new Error('DropZone not found')

      fireEvent.drop(dropZone, {
        dataTransfer: { files: createFileList([newFile]), types: ['Files'] },
      })

      expect(onSelectFiles).toHaveBeenCalledTimes(1)
      expect(onSelectFiles).toHaveBeenCalledWith(expect.anything(), [existingFile, newFile])
    })

    it('ボタンから選択したファイルを選択済みのファイルに結合して onSelectFiles に渡す', async () => {
      const onSelectFiles = vi.fn()
      renderAppendable([existingFile], onSelectFiles)

      const input = document.querySelector<HTMLInputElement>('input[type="file"]')
      if (!input) throw new Error('Input not found')

      await userEvent.upload(input, newFile)

      expect(onSelectFiles).toHaveBeenCalledTimes(1)
      expect(onSelectFiles).toHaveBeenCalledWith(expect.anything(), [existingFile, newFile])
    })

    it('input.files を files に同期する', () => {
      const { rerender } = renderAppendable([existingFile])

      expect(filesSetter).toHaveBeenLastCalledWith([existingFile])

      rerender(
        <IntlProvider locale="ja">
          <DropZone
            name="test_file"
            multiple={{ appendable: true }}
            files={[existingFile, newFile]}
            onSelectFiles={vi.fn()}
          >
            ファイルをドロップ
          </DropZone>
        </IntlProvider>,
      )

      expect(filesSetter).toHaveBeenLastCalledWith([existingFile, newFile])
    })

    it('input.files の同期で change が発火しても onSelectFiles は呼ばれない', () => {
      // Safari の input.files 代入時の挙動を再現する
      filesSetter.mockImplementation(function (this: HTMLInputElement) {
        fireEvent.change(this)
      })
      const onSelectFiles = vi.fn()
      renderAppendable([existingFile], onSelectFiles)

      expect(filesSetter).toHaveBeenCalled()
      expect(onSelectFiles).not.toHaveBeenCalled()
    })

    it('ドロップ時の input.files への代入で change が発火しても onSelectFiles は1回だけ呼ばれる', () => {
      // Safari の input.files 代入時の挙動を再現する
      filesSetter.mockImplementation(function (this: HTMLInputElement) {
        fireEvent.change(this)
      })
      const onSelectFiles = vi.fn()
      const { container } = renderAppendable([existingFile], onSelectFiles)

      const dropZone = container.querySelector('.smarthr-ui-DropZone')
      if (!dropZone) throw new Error('DropZone not found')

      fireEvent.drop(dropZone, {
        dataTransfer: { files: createFileList([newFile]), types: ['Files'] },
      })

      expect(onSelectFiles).toHaveBeenCalledTimes(1)
      expect(onSelectFiles).toHaveBeenCalledWith(expect.anything(), [existingFile, newFile])
    })

    it('ドロップしたファイルのうち accept に一致しないものは、選択済みのファイルと結合されずに onSelectFiles に渡される', () => {
      const onSelectFiles = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <DropZone
            name="test_file"
            accept=".pdf"
            multiple={{ appendable: true }}
            files={[existingFile]}
            onSelectFiles={onSelectFiles}
          >
            ファイルをドロップ
          </DropZone>
        </IntlProvider>,
      )

      const dropZone = container.querySelector('.smarthr-ui-DropZone')
      if (!dropZone) throw new Error('DropZone not found')

      const invalidFile = new File(['content'], 'test.msg', {
        type: 'application/vnd.ms-outlook',
      })

      fireEvent.drop(dropZone, {
        dataTransfer: { files: createFileList([invalidFile]), types: ['Files'] },
      })

      expect(onSelectFiles).toHaveBeenCalledTimes(1)
      expect(onSelectFiles).toHaveBeenCalledWith(expect.anything(), [existingFile])
    })

    it('ドロップした複数ファイルのうち accept に一致するものだけが、選択済みのファイルと結合されて onSelectFiles に渡される', () => {
      const onSelectFiles = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <DropZone
            name="test_file"
            accept=".pdf"
            multiple={{ appendable: true }}
            files={[existingFile]}
            onSelectFiles={onSelectFiles}
          >
            ファイルをドロップ
          </DropZone>
        </IntlProvider>,
      )

      const dropZone = container.querySelector('.smarthr-ui-DropZone')
      if (!dropZone) throw new Error('DropZone not found')

      const validFile = new File(['content'], 'test.pdf', { type: 'application/pdf' })
      const invalidFile = new File(['content'], 'test.msg', {
        type: 'application/vnd.ms-outlook',
      })

      fireEvent.drop(dropZone, {
        dataTransfer: { files: createFileList([validFile, invalidFile]), types: ['Files'] },
      })

      expect(onSelectFiles).toHaveBeenCalledTimes(1)
      expect(onSelectFiles).toHaveBeenCalledWith(expect.anything(), [existingFile, validFile])
    })
  })

  describe('accept に一致せず除外したファイルの通知', () => {
    stubInputFilesSetter()

    const invalidFile = new File(['content'], 'test.msg', { type: 'application/vnd.ms-outlook' })
    const validFile = new File(['content'], 'test.pdf', { type: 'application/pdf' })
    const message = '選択できない形式のファイルを除外しました：test.msg'

    const drop = (container: HTMLElement, files: File[]) => {
      const dropZone = container.querySelector('.smarthr-ui-DropZone')
      if (!dropZone) throw new Error('DropZone not found')

      fireEvent.drop(dropZone, { dataTransfer: { files: createFileList(files), types: ['Files'] } })
    }

    it('FormControl内の場合、除外したファイル名がメッセージとして表示され、次のドロップで消えること', () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="ファイル">
              <DropZone name="test_file" accept=".pdf" onSelectFiles={vi.fn()}>
                ファイルをドロップ
              </DropZone>
            </FormControl>
          </form>
        </IntlProvider>,
      )

      drop(container, [validFile, invalidFile])

      expect(screen.getByText(message)).toBeInTheDocument()
      // HINT: 除外後の値は正常なため、入力要素はエラー扱いにしない
      expect(container.querySelector('input[type="file"]')).not.toHaveAttribute('aria-invalid')

      drop(container, [validFile])

      expect(screen.queryByText(message)).not.toBeInTheDocument()
    })

    it('ファイル選択ダイアログで選択し直すとメッセージが消えること', () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="ファイル">
              <DropZone name="test_file" accept=".pdf" onSelectFiles={vi.fn()}>
                ファイルをドロップ
              </DropZone>
            </FormControl>
          </form>
        </IntlProvider>,
      )

      drop(container, [invalidFile])
      expect(screen.getByText(message)).toBeInTheDocument()

      const input = container.querySelector('input[type="file"]')
      if (!input) throw new Error('input not found')

      fireEvent.change(input, { target: { files: createFileList([validFile]) } })

      expect(screen.queryByText(message)).not.toBeInTheDocument()
    })

    it('FormControl外の場合、メッセージは表示されないこと', () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <DropZone name="test_file" accept=".pdf" onSelectFiles={vi.fn()}>
            ファイルをドロップ
          </DropZone>
        </IntlProvider>,
      )

      drop(container, [invalidFile])

      expect(screen.queryByText(message)).not.toBeInTheDocument()
    })
  })
})
