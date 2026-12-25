import { Editor, generateJSON } from '@tiptap/core'
import { describe, expect, it } from 'vitest'

import { ALL_FEATURES, configureExtensions } from './configureExtensions'
import { createSchemaExtensions } from './schemaExtensions'

import type { JSONContent } from '@tiptap/core'

type Outline = string | [string, ...Outline[]]

const toOutline = (node: JSONContent): Outline =>
  node.type === 'text' ? node.text! : [node.type!, ...(node.content ?? []).map(toOutline)]

const parse = (html: string) =>
  (generateJSON(html, createSchemaExtensions()).content ?? []).map(toOutline)

describe('改行 1 つだけのブロックの読み込み', () => {
  it.each([
    [
      '段落',
      '<p>前</p><p><br></p><p>後</p>',
      [['paragraph', '前'], ['paragraph'], ['paragraph', '後']],
    ],
    [
      '文字スタイルの span で包まれた段落',
      '<p><span style="font-size: 18px;"><br></span></p>',
      [['paragraph']],
    ],
    ['見出し', '<h2><br></h2>', [['heading']]],
    ['リスト項目', '<ul><li><br></li></ul>', [['bulletList', ['listItem', ['paragraph']]]]],
    [
      '表のセル',
      '<table><tbody><tr><td><br></td></tr></tbody></table>',
      [['table', ['tableRow', ['tableCell', ['paragraph']]]]],
    ],
  ])('%s は、ブラウザと同じく空の 1 行として読む', (_, html, expected) => {
    expect(parse(html)).toEqual(expected)
  })

  it.each([
    ['文字の後ろの改行', '<p>前<br></p>', [['paragraph', '前', ['hardBreak']]]],
    ['文字の前の改行', '<p><br>後</p>', [['paragraph', ['hardBreak'], '後']]],
    ['2 つ続く改行', '<p><br><br></p>', [['paragraph', ['hardBreak'], ['hardBreak']]]],
    ['&nbsp; の前の改行', '<p><br>&nbsp;</p>', [['paragraph', ['hardBreak'], '\u00a0']]],
    ['全角空白の前の改行', '<p><br>\u3000</p>', [['paragraph', ['hardBreak'], '\u3000']]],
    [
      '空白を保つ段落の、改行文字の前の改行',
      '<p style="white-space: pre-wrap;"><br>\n\n</p>',
      [['paragraph', ['hardBreak'], ['hardBreak'], ['hardBreak']]],
    ],
  ])('%s は改行として読む', (_, html, expected) => {
    expect(parse(html)).toEqual(expected)
  })

  it('エディタに読み込んでも空の段落になる', () => {
    const editor = new Editor({
      extensions: configureExtensions({ features: ALL_FEATURES }),
      content: '<p>前</p><p><br></p><p>後</p>',
    })

    expect((editor.getJSON().content ?? []).map(toOutline)).toEqual([
      ['paragraph', '前'],
      ['paragraph'],
      ['paragraph', '後'],
    ])

    editor.destroy()
  })
})
