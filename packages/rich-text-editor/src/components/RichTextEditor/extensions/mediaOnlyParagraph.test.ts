import { generateJSON } from '@tiptap/core'
import { describe, expect, it } from 'vitest'

import { createSchemaExtensions } from './schemaExtensions'

import type { JSONContent } from '@tiptap/core'

type Outline = string | [string, ...Outline[]]

const toOutline = (node: JSONContent): Outline =>
  node.type === 'text' ? node.text! : [node.type!, ...(node.content ?? []).map(toOutline)]

const parse = (html: string) =>
  (generateJSON(html, createSchemaExtensions()).content ?? []).map(toOutline)

const IMG = '<img src="https://example.com/image.png">'
const VIDEO = '<iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ"></iframe>'

describe('画像か動画しか入っていない段落の読み込み', () => {
  it.each([
    ['画像', `<p>${IMG}</p>`, [['image']]],
    ['動画', `<p>${VIDEO}</p>`, [['youtube']]],
    [
      'Froala の動画（文字スタイルの span で包まれ、末尾に br）',
      `<p dir="ltr"><span style="font-size:11pt;color:#353744;vertical-align:baseline;"><span class="fr-video fr-deletable fr-fvc fr-draggable fr-dvb">${VIDEO}</span></span><br></p>`,
      [['youtube']],
    ],
    [
      'Froala の画像',
      `<p dir="ltr"><img src="https://example.com/image.png" style="width: 592px;" class="fr-fic fr-dib"></p>`,
      [['image']],
    ],
    ['画像と空白', `<p>\n  ${IMG} </p>`, [['image']]],
    ['画像が2つ', `<p>${IMG}${IMG}</p>`, [['image'], ['image']]],
    ['前に改行がある画像', `<p><br>${IMG}</p>`, [['image']]],
    [
      'リスト項目の2つ目の段落',
      `<ul><li><p>前</p><p>${IMG}</p></li></ul>`,
      [['bulletList', ['listItem', ['paragraph', '前'], ['image']]]],
    ],
    [
      'リスト項目の中の表のセルの中',
      `<ul><li><p>前</p><table><tbody><tr><td><p>${IMG}</p></td></tr></tbody></table></li></ul>`,
      [
        [
          'bulletList',
          ['listItem', ['paragraph', '前'], ['table', ['tableRow', ['tableCell', ['image']]]]],
        ],
      ],
    ],
    [
      '表のセルの中',
      `<table><tbody><tr><td><p>${IMG}</p></td></tr></tbody></table>`,
      [['table', ['tableRow', ['tableCell', ['image']]]]],
    ],
  ])('%s は段落で包まずに読む', (_, html, expected) => {
    expect(parse(html)).toEqual(expected)
  })

  it.each([
    ['文字の間の画像', `<p>前${IMG}後</p>`, [['paragraph', '前'], ['image'], ['paragraph', '後']]],
    [
      'リスト項目の先頭の段落',
      `<ul><li><p>${IMG}</p></li></ul>`,
      [['bulletList', ['listItem', ['paragraph'], ['image']]]],
    ],
    [
      'リスト項目の先頭の、div で包まれた段落',
      `<ul><li><div><p>${IMG}</p></div><p>後</p></li></ul>`,
      [['bulletList', ['listItem', ['paragraph'], ['image'], ['paragraph', '後']]]],
    ],
    [
      'リスト項目の先頭の、空の span の後ろの段落',
      `<ul><li><span></span><p>${IMG}</p></li></ul>`,
      [['bulletList', ['listItem', ['paragraph'], ['image']]]],
    ],
    [
      'リスト項目の先頭の、アンカーの後ろの段落',
      `<ul><li><a name="x"></a><p>${IMG}</p></li></ul>`,
      [['bulletList', ['listItem', ['paragraph'], ['image']]]],
    ],
    [
      'リスト項目の先頭の、HTML コメントの後ろの段落',
      `<ul><li><!-- image --><p>${IMG}</p><p>後</p></li></ul>`,
      [['bulletList', ['listItem', ['paragraph'], ['image'], ['paragraph', '後']]]],
    ],
    [
      'リスト項目の先頭の、画像で始まる段落',
      `<ul><li><p>${IMG}後</p></li></ul>`,
      [['bulletList', ['listItem', ['paragraph'], ['image'], ['paragraph', '後']]]],
    ],
    [
      '読み込めない画像で始まる段落',
      '<p><img src="blob:https://example.com/x">後</p>',
      [['paragraph', '後']],
    ],
    [
      'リスト項目の先頭の、div で包まれた動画だけの段落',
      `<ul><li><div><p>${VIDEO}</p></div></li></ul>`,
      [['bulletList', ['listItem', ['paragraph'], ['youtube']]]],
    ],
    [
      '読み込めない画像だけ',
      '<p>前</p><p><img src="blob:https://example.com/x"></p><p>後</p>',
      [['paragraph', '前'], ['paragraph'], ['paragraph', '後']],
    ],
    [
      'YouTube 以外の iframe だけ',
      '<p>前</p><p><iframe src="https://example.com/embed"></iframe></p><p>後</p>',
      [['paragraph', '前'], ['paragraph'], ['paragraph', '後']],
    ],
  ])('%s は今までどおりに読む', (_, html, expected) => {
    expect(parse(html)).toEqual(expected)
  })
})

describe('画像か動画で始まり、文字が続く段落の読み込み', () => {
  it.each([
    [
      'Froala の回り込みの画像',
      '<p><img src="https://example.com/image.png" class="fr-fic fr-dii fr-fil" style="width: 100px;">回り込む文</p>',
      [['image'], ['paragraph', '回り込む文']],
    ],
    [
      'Froala のキャプション付きの画像',
      '<p><span class="fr-img-caption fr-fic fr-dib" style="width: 300px;"><span class="fr-img-wrap"><img src="https://example.com/image.png"><span class="fr-inner">キャプション</span></span></span></p>',
      [['image'], ['paragraph', 'キャプション']],
    ],
    ['動画と文字', `<p>${VIDEO}後</p>`, [['youtube'], ['paragraph', '後']]],
    ['画像と &nbsp;', `<p>${IMG}&nbsp;</p>`, [['image'], ['paragraph', '\u00a0']]],
    [
      '表のセルの中',
      `<table><tbody><tr><td><p>${IMG}後</p></td></tr></tbody></table>`,
      [['table', ['tableRow', ['tableCell', ['image'], ['paragraph', '後']]]]],
    ],
  ])('%s は、画像や動画の前に空の段落を作らない', (_, html, expected) => {
    expect(parse(html)).toEqual(expected)
  })

  it.each([
    ['font-weight: bold', 'bold'],
    ['font-weight: 700', 'bold'],
    ['font-style: italic', 'italic'],
    ['text-decoration: underline', 'underline'],
    ['text-decoration: line-through', 'strike'],
  ])(
    '段落に付いた文字の書式（%s）は、画像の前に空の段落が残っても、後ろの文字に残す',
    (style, mark) => {
      const { content } = generateJSON(
        `<p style="${style};">${IMG}後</p>`,
        createSchemaExtensions(),
      )

      expect(content.map(toOutline)).toEqual([['paragraph'], ['image'], ['paragraph', '後']])
      expect(content.at(-1).content[0].marks).toMatchObject([{ type: mark }])
    },
  )

  it.each(['font-weight: 400', 'font-style: normal', 'text-decoration: none'])(
    '文字の書式にならないスタイル（%s）の段落は、画像の前に空の段落を作らない',
    (style) => {
      expect(parse(`<p style="${style};">${IMG}後</p>`)).toEqual([['image'], ['paragraph', '後']])
    },
  )

  it('画像の後ろの改行は残す', () => {
    expect(parse(`<p>${IMG}<br>後</p>`)).toEqual([['image'], ['paragraph', ['hardBreak'], '後']])
  })

  it('画像の前の改行は、段落の書式ごと残す', () => {
    const [first] = generateJSON(
      `<p style="text-align: center;"><br>${IMG}後</p>`,
      createSchemaExtensions(),
    ).content

    expect(first).toMatchObject({
      type: 'paragraph',
      attrs: { textAlign: 'center' },
      content: [{ type: 'hardBreak' }],
    })
  })

  it('空白を保つ段落では、画像の前の改行を残す', () => {
    expect(parse(`<p style="white-space: pre-wrap;">\n\n${IMG}後</p>`)).toEqual([
      ['paragraph', ['hardBreak'], ['hardBreak']],
      ['image'],
      ['paragraph', '後'],
    ])
  })
})

describe('画像か動画しか入っていない段落の揃え', () => {
  const parseNodes = (html: string) => generateJSON(html, createSchemaExtensions()).content ?? []
  const GOOGLE_DOCS_IMAGE =
    '<span style="border:none;display:inline-block;overflow:hidden;width:602px;height:339px;"><img src="https://example.com/image.png" width="602" height="339" style="margin-left:0px;margin-top:0px;"></span>'

  it.each([
    ['center', 'center'],
    ['right', 'right'],
    ['left', null],
    ['justify', null],
  ])(
    'Google ドキュメントの形の、text-align: %s の段落の画像は寄せ方 %s で読む',
    (textAlign, align) => {
      const [node] = parseNodes(
        `<p dir="ltr" style="line-height:1.38;text-align:${textAlign};margin-top:0pt;margin-bottom:0pt;"><span style="font-size:11pt;">${GOOGLE_DOCS_IMAGE}</span></p>`,
      )
      expect(node).toMatchObject({ type: 'image', attrs: { align } })
    },
  )

  it('動画も段落の揃えで読む', () => {
    const [node] = parseNodes(`<p style="text-align: right">${VIDEO}</p>`)
    expect(node).toMatchObject({ type: 'youtube', attrs: { align: 'right' } })
  })

  it('画像自身の寄せ方を段落の揃えより優先する', () => {
    const [node] = parseNodes(
      `<p style="text-align: center"><img src="https://example.com/image.png" style="display: block; margin-left: auto"></p>`,
    )
    expect(node).toMatchObject({ type: 'image', attrs: { align: 'right' } })
  })

  it.each(['display: block', 'float: left'])(
    '%s の画像には段落の揃えが効かないので使わない',
    (style) => {
      const [node] = parseNodes(
        `<p style="text-align: center"><img src="https://example.com/image.png" style="${style}"></p>`,
      )
      expect(node).toMatchObject({ type: 'image', attrs: { align: null } })
    },
  )

  it.each(['float: left', 'display: block; text-align: left'])(
    '画像を包む要素が %s なら、段落の揃えが画像に届かないので使わない',
    (style) => {
      const [node] = parseNodes(
        `<p style="text-align: center"><span style="${style}">${IMG}</span></p>`,
      )
      expect(node).toMatchObject({ type: 'image', attrs: { align: null } })
    },
  )

  it('文字と混ざった段落の揃えは使わない', () => {
    expect(parseNodes(`<p style="text-align: center">前${IMG}後</p>`)[1]).toMatchObject({
      type: 'image',
      attrs: { align: null },
    })
  })

  it('リスト項目の先頭の段落でも揃えを使う', () => {
    const [list] = parseNodes(`<ul><li><p style="text-align: center">${IMG}</p></li></ul>`)
    expect(list.content?.[0].content?.[1]).toMatchObject({
      type: 'image',
      attrs: { align: 'center' },
    })
  })
})

describe('video の代替テキスト', () => {
  const parseNodes = (html: string) => generateJSON(html, createSchemaExtensions()).content ?? []
  const WITH_FALLBACK = '<video src="/a.mp4">Your browser does not support HTML5 video.</video>'
  const WITHOUT_FALLBACK = '<video src="/a.mp4"></video>'

  it.each([
    ['段落', (video: string) => `<p>${video}</p>`],
    ['揃えを指定した段落', (video: string) => `<p style="text-align: center">${video}</p>`],
    ['リスト項目の2つ目の段落', (video: string) => `<ul><li><p>前</p><p>${video}</p></li></ul>`],
    [
      'リスト項目の、動画だけの段落の後ろの段落',
      (video: string) => `<ul><li><p>${video}</p><p>${IMG}</p></li></ul>`,
    ],
    [
      'リスト項目の、動画の後ろの段落',
      (video: string) => `<ul><li>${video}<p>${IMG}</p></li></ul>`,
    ],
  ])('%s の読み込みを、代替テキストの有無で変えない', (_, toHTML) => {
    expect(parseNodes(toHTML(WITH_FALLBACK))).toEqual(parseNodes(toHTML(WITHOUT_FALLBACK)))
  })
})
