// &nbsp; は trim で消えるが、読み込みでは文字として残り段落になる
const COLLAPSIBLE_WHITESPACE = /^[ \t\n\r\f]*$/

// textContent で見ないのは、video の中の再生できないブラウザ向けの代替テキストまで数えるため
export const hasText = (node: Node): boolean => {
  if (node.nodeType === node.TEXT_NODE) return !COLLAPSIBLE_WHITESPACE.test(node.nodeValue ?? '')
  if (node.nodeName === 'VIDEO') return false

  return Array.from(node.childNodes).some(hasText)
}

// ProseMirror と同じく、pre か white-space: pre* の要素の中では空白も文字として読む
const preservesWhitespace = (node: Node) => {
  for (let element = node.parentElement; element; element = element.parentElement) {
    if (element.tagName === 'PRE' || /pre/.test((element as HTMLElement).style.whiteSpace)) {
      return true
    }
  }

  return false
}

export const hasParagraphText = (node: Node): boolean => {
  if (node.nodeType === node.TEXT_NODE) {
    return hasText(node) || (Boolean(node.nodeValue) && preservesWhitespace(node))
  }
  if (node.nodeName === 'VIDEO') return false

  return Array.from(node.childNodes).some(hasParagraphText)
}
