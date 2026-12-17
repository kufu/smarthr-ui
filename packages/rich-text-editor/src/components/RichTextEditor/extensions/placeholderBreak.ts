import { hasParagraphText } from './paragraphText'

import type { AnyExtension, Node } from '@tiptap/core'

const BLOCK_SELECTOR = 'p, h1, h2, h3, h4, h5, h6, li, td, th'
const BREAK_OR_MEDIA = 'br, img, iframe, video'

/**
 * ブラウザは中身が br 1 つだけのブロックを、改行ではなく空の 1 行として描く。Froala などはこの形で空行を保存する。
 * 末尾の br をすべて読み飛ばさないのは、このエディタが文字の後ろの Shift+Enter を `<p>文字<br></p>` と書き出し、
 * 2 行で表示するため
 */
const isPlaceholderBreak = (br: HTMLElement) => {
  const block = br.closest(BLOCK_SELECTOR)

  // 先頭の br かを先に見るのは、br ごとにブロック全体を調べると、改行の多いブロックで読み込みが遅くなるため
  return (
    block !== null &&
    block.querySelector(BREAK_OR_MEDIA) === br &&
    block.querySelectorAll(BREAK_OR_MEDIA).length === 1 &&
    !hasParagraphText(block)
  )
}

export const patchPlaceholderBreak = (extension: AnyExtension): AnyExtension => {
  if (extension.name !== 'hardBreak') return extension

  return (extension as Node).extend({
    // this.parent() を呼ばないのは、Tiptap の extend が設定を写すため、後から extend されると規則が二重に入るため
    parseHTML() {
      return [
        {
          tag: 'br',
          priority: 60,
          ignore: true,
          getAttrs: (element: HTMLElement) => (isPlaceholderBreak(element) ? null : false),
        },
        { tag: 'br' },
      ]
    },
  })
}
