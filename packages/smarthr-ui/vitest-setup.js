import '@testing-library/jest-dom/vitest'

// ResizeObserver のモック
global.ResizeObserver = class ResizeObserver {
  constructor(callback) {
    this.callback = callback
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

// react-pdf(pdfjs-dist)がモジュールロード時に参照するため必要なモック
global.DOMMatrix = class DOMMatrix {}

// jsdomがwindow.scrollToを実装していないため必要なモック
window.scrollTo = () => {}

// jsdomがElement.prototype.scrollIntoViewを実装していないため必要なモック
Element.prototype.scrollIntoView = () => {}

// jsdomはDataTransferを実装していない(FileListはjsdom内部でしか生成できないため)。
// ファイル削除時にinput.filesを再構築する機能などを検証するため、items.add()と
// filesゲッターのみを備えた最小限のモックを用意する
global.DataTransfer = class DataTransfer {
  items = {
    _files: [],
    add(file) {
      this._files.push(file)
    },
  }

  get files() {
    const list = [...this.items._files]
    list.item = (index) => list[index] ?? null
    return list
  }
}
