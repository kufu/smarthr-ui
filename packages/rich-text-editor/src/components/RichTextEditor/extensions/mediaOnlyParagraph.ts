import { isSafeImageSrc, isSafeVideoSrc } from '../serializers/safeAttributes'

import { readVideoSrc } from './Video/readVideoSrc'
import { hasParagraphText, hasText } from './paragraphText'
import { isYoutubeEmbedSrc } from './youtubeUrl'

import type { MediaAlign } from './mediaAlign'
import type { TagParseRule } from '@tiptap/pm/model'

const isReadableMedia = (element: Element) => {
  if (element.tagName === 'IMG') return isSafeImageSrc(element.getAttribute('src'))
  if (element.tagName === 'VIDEO') return isSafeVideoSrc(readVideoSrc(element))

  return isYoutubeEmbedSrc(element.getAttribute('src'))
}

const hasParagraphContent = (node: Node): boolean => {
  if (node.nodeName === 'BR') return true
  if (node.nodeType === node.TEXT_NODE || node.nodeName === 'VIDEO') return hasParagraphText(node)

  return Array.from(node.childNodes).some(hasParagraphContent)
}

const hasBefore = (container: Node, target: Node, test: (node: Node) => boolean): boolean => {
  for (const child of Array.from(container.childNodes)) {
    if (child === target) return false
    if (child.contains(target)) return hasBefore(child, target, test)
    if (test(child)) return true
  }

  return false
}

// br ごとに段落全体を調べ直すと、改行の多い段落で読み込みが遅くなる
const mediaOnlyParagraphs = new WeakMap<Element, boolean>()

const judgeContainsOnlyMedia = (paragraph: Element) => {
  if (hasText(paragraph)) return false

  const media = Array.from(paragraph.querySelectorAll('img, iframe, video'))

  return media.length > 0 && media.every(isReadableMedia)
}

const containsOnlyMedia = (paragraph: Element) => {
  let result = mediaOnlyParagraphs.get(paragraph)

  if (result === undefined) {
    result = judgeContainsOnlyMedia(paragraph)
    mediaOnlyParagraphs.set(paragraph, result)
  }

  return result
}

// リスト項目は先頭に段落を要するため、先頭の段落を読み飛ばすと中身がリストの外へ追い出される。
// 親や兄弟の要素で判定しないのは、包みの div や空の span を挟むと先頭なのに判定から漏れるため
const isFirstInListItem = (paragraph: Element) => {
  const listItem = paragraph.closest('li')

  return listItem !== null && !hasBefore(listItem, paragraph, hasText)
}

// ProseMirror は skip した要素のスタイルを読まないため、段落を読み飛ばすと中の文字の書式が消える
const hasTextFormat = ({ style }: HTMLElement) =>
  /^(bold(er)?|[5-9]\d{2,})$/.test(style.fontWeight) ||
  style.fontStyle === 'italic' ||
  /underline|line-through/.test(style.getPropertyValue('text-decoration'))

// 画像や動画はブロックとして段落の外へ出るため、前に中身が無いと段落が空のまま残る
const startsWithMedia = (paragraph: Element) => {
  const media = paragraph.querySelector('img, iframe, video')

  return (
    media !== null && isReadableMedia(media) && !hasBefore(paragraph, media, hasParagraphContent)
  )
}

const INLINE_DISPLAYS = new Set(['', 'inline', 'inline-block'])

const isInlineLevel = (element: HTMLElement) => {
  const float = element.style.getPropertyValue('float')

  return INLINE_DISPLAYS.has(element.style.display) && (!float || float === 'none')
}

/**
 * 文字と混ざった段落の揃えを使わないのは、画像や動画がブロックとして文字の行から外れ、
 * 揃えを移すと元の見た目と変わりうるため
 */
export const parseParagraphMediaAlign = (media: HTMLElement): MediaAlign | null => {
  const paragraph = media.closest<HTMLElement>('p')

  if (!paragraph || !containsOnlyMedia(paragraph)) return null

  // text-align はインライン表示の要素にしか効かない。段落までの間にブロック表示や float の要素があると、
  // 段落の揃えで動いていない
  for (
    let element: HTMLElement | null = media;
    element && element !== paragraph;
    element = element.parentElement
  ) {
    if (!isInlineLevel(element)) return null
  }

  const { textAlign } = paragraph.style

  return textAlign === 'center' || textAlign === 'right' ? textAlign : null
}

// br を ignore にしないのは、ProseMirror が読み飛ばした br の代わりに空の段落を作るため。
// 文字の続く段落の br を読み飛ばさないのは、ブラウザが画像の後ろの改行を空行として表示するため
export const MEDIA_PARAGRAPH_PARSE_RULES: TagParseRule[] = [
  {
    tag: 'p',
    priority: 60,
    skip: true,
    getAttrs: (element) =>
      (containsOnlyMedia(element) || (startsWithMedia(element) && !hasTextFormat(element))) &&
      !isFirstInListItem(element)
        ? null
        : false,
  },
  {
    tag: 'br',
    priority: 60,
    skip: true,
    getAttrs: (element) => {
      const paragraph = element.closest('p')

      return paragraph && containsOnlyMedia(paragraph) && !isFirstInListItem(paragraph)
        ? null
        : false
    },
  },
]
