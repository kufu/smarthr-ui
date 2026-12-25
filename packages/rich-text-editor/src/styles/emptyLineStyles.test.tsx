import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { render } from '@testing-library/react'
import postcss from 'postcss'
import tailwindcss from 'tailwindcss'
import { beforeAll, describe, expect, it } from 'vitest'

import { RichTextViewer } from '../components/RichTextEditor'

import type { RichTextJSON } from '../components/RichTextEditor'

const ENTRY = join(dirname(fileURLToPath(import.meta.url)), 'index.css')

const ONE_LINE = '"\u200B"'

const paragraph = (text?: string) => ({
  ...(text ? { content: [{ type: 'text', text }] } : {}),
  type: 'paragraph',
})

beforeAll(async () => {
  const { css } = await postcss([tailwindcss()]).process(readFileSync(ENTRY, 'utf8'), {
    from: ENTRY,
  })
  const style = document.createElement('style')

  style.textContent = css
  document.head.appendChild(style)
}, 60_000)

const afterContentOf = (element: Element) => getComputedStyle(element, '::after').content

const renderViewer = (content: RichTextJSON['content']) => {
  const { container } = render(<RichTextViewer content={{ type: 'doc', content }} />)

  return container.firstElementChild!
}

describe('Viewer の空行', () => {
  it('段落の間の空の段落は、エディタと同じく 1 行ぶんの文字を持つ', () => {
    const root = renderViewer([paragraph('前'), paragraph(), paragraph('後')])

    expect(afterContentOf(root.children[1])).toBe(ONE_LINE)
  })

  it('見出しの間の空の見出しも、1 行ぶんの文字を持つ', () => {
    const root = renderViewer([
      paragraph('前'),
      { type: 'heading', attrs: { level: 2 } },
      paragraph('後'),
    ])

    expect(afterContentOf(root.children[1])).toBe(ONE_LINE)
  })

  it('リスト項目・引用・表のセルの中の空の段落も、1 行ぶんの文字を持つ', () => {
    const root = renderViewer([
      {
        type: 'bulletList',
        content: [{ type: 'listItem', content: [paragraph()] }],
      },
      { type: 'blockquote', content: [paragraph('引用'), paragraph()] },
      {
        type: 'table',
        content: [{ type: 'tableRow', content: [{ type: 'tableCell', content: [paragraph()] }] }],
      },
      paragraph('後'),
    ])

    expect(
      Array.from(root.querySelectorAll('li p, blockquote p:empty, td p')).map(afterContentOf),
    ).toEqual([ONE_LINE, ONE_LINE, ONE_LINE])
  })

  it.each([
    ['区切り線の後ろの空の段落', [{ type: 'horizontalRule' }, paragraph()]],
    ['段落の後ろの空の段落', [paragraph(), paragraph()]],
    ['空の見出し', [{ type: 'heading', attrs: { level: 2 } }]],
  ])(
    '本文の最後の%sは、エディタが自動で足す段落と見分けられないため文字を持たない',
    (_, blocks) => {
      const root = renderViewer([paragraph('前'), ...blocks])

      expect(afterContentOf(root.lastElementChild!)).toBe('none')
    },
  )

  it('空の文書は文字を持たない', () => {
    const root = renderViewer([paragraph()])

    expect(afterContentOf(root.firstElementChild!)).toBe('none')
  })
})
