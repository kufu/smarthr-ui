import { isSectioningContent } from './isSectioningContent'

import type { ComponentType } from 'react'

// HINT: styled-componentsで作ったコンポーネントは、extend・attrs・withConfigを挟んでも
// 対象の要素名をtargetに保持する。styled-componentsに依存せず、同じ形のコンポーネントで検証する
const createStyledLike = (target: string | ComponentType) => Object.assign(() => null, { target })

describe('isSectioningContent', () => {
  const sectioningContents = ['article', 'aside', 'nav', 'section'] as const
  const notSectioningContents = ['div', 'span', 'p', 'h1', 'ul', 'li', 'a'] as const

  it('sectioningContents に含まれる要素の場合、true が返ること', () => {
    sectioningContents.forEach((type) => {
      expect(isSectioningContent(type)).toBe(true)
    })
  })

  it('sectioningContents に含まれる要素が StyledComponent の場合、true が返ること', () => {
    sectioningContents.forEach((type) => {
      expect(isSectioningContent(createStyledLike(type))).toBe(true)
    })
  })

  it('sectioningContents に含まれない要素の場合、false が返ること', () => {
    notSectioningContents.forEach((type) => {
      expect(isSectioningContent(type)).toBe(false)
    })
  })

  it('sectioningContents に含まれない要素が StyledComponent の場合、false が返ること', () => {
    notSectioningContents.forEach((type) => {
      expect(isSectioningContent(createStyledLike(type))).toBe(false)
    })
  })

  it('コンポーネントを styled 化した場合は、要素名ではないため false が返ること', () => {
    const Component = () => null

    expect(isSectioningContent(createStyledLike(Component))).toBe(false)
  })

  it('StyledComponent ではないコンポーネントの場合、false が返ること', () => {
    const Component = () => null

    expect(isSectioningContent(Component)).toBe(false)
  })
})
