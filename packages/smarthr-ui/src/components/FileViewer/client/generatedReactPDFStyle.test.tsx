import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

import { render } from '@testing-library/react'

import { ReactPDFStyle } from './generatedReactPDFStyle'

const require = createRequire(import.meta.url)

// generate.sh が複製する、react-pdf のCSS(複製する順)
const SOURCE_CSS_PATHS = [
  'react-pdf/dist/Page/TextLayer.css',
  'react-pdf/dist/Page/AnnotationLayer.css',
]

describe('ReactPDFStyle', () => {
  // HINT: react-pdf が必要とするCSSを複製して配信しているため、react-pdf を更新した際に再生成が漏れると、
  // react-pdf 本体と配信するCSSのバージョンが一致しなくなる。更新時に気づけるよう、内容の一致を検証する
  it('インストールされている react-pdf のCSSと一致する(一致しない場合は、client/generate.sh を実行して再生成する)', () => {
    const { container } = render(<ReactPDFStyle />)
    const expected = SOURCE_CSS_PATHS.map((path) =>
      readFileSync(require.resolve(path), 'utf8'),
    ).join('')

    expect(container.querySelector('style')?.textContent?.trim()).toBe(expected.trim())
  })
})
