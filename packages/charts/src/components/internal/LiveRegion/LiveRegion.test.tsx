import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { LiveRegion } from './LiveRegion'

import type { ComponentPropsWithoutRef } from 'react'

const advance = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))

describe('LiveRegion', () => {
  let container: HTMLElement
  let root: ReturnType<typeof createRoot>

  const render = (props: ComponentPropsWithoutRef<typeof LiveRegion> = {}) => {
    act(() => root.render(<LiveRegion {...props} id="live" visuallyHidden />))

    return {
      wrapper: container.firstElementChild as HTMLElement,
      visible: container.querySelector<HTMLElement>('#live')!,
      status: container.querySelector<HTMLElement>('[role="status"]')!,
    }
  }

  beforeEach(() => {
    vi.useFakeTimers()
    container = document.body.appendChild(document.createElement('div'))
    root = createRoot(container)
  })

  afterEach(() => {
    act(() => root.unmount())
    container.remove()
    vi.useRealTimers()
  })

  it('visuallyHiddenでは全体を隠し、idは見える側(aria-hidden)の要素に付く', () => {
    const { wrapper, visible, status } = render()

    expect(wrapper.tagName).toBe('SPAN')
    expect(wrapper.classList.contains('smarthr-ui-VisuallyHiddenText')).toBe(true)
    expect(visible.parentElement).toBe(wrapper)
    expect(visible.getAttribute('aria-hidden')).toBe('true')
    expect(status.parentElement).toBe(wrapper)
    expect(status.tagName).toBe('SPAN')
    expect(status.id).toBe('')
    expect(status.textContent).toBe('')
  })

  it('見える側に書き込まれた文を、遅らせてrole="status"の要素に写す', async () => {
    const { visible, status } = render()

    visible.textContent = '系列1 項目A 1'
    await advance(99)
    expect(status.textContent).toBe('')
    await advance(1)
    expect(status.textContent).toBe('系列1 項目A 1')
  })

  it('遅延のあいだに続けて書き込まれた場合は、最後の文だけを写す', async () => {
    const { visible, status } = render()

    visible.textContent = '系列1 項目A 1'
    await advance(50)
    visible.textContent = '系列1 項目B 2'
    await advance(99)
    expect(status.textContent).toBe('')
    await advance(1)
    expect(status.textContent).toBe('系列1 項目B 2')
  })

  it('見える側が空に戻ったら、role="status"の要素も空に戻す', async () => {
    const { visible, status } = render()

    visible.textContent = '系列1 項目A 1'
    await advance(100)
    visible.textContent = ''
    await advance(100)
    expect(status.textContent).toBe('')
  })

  it('同じ文が続けて書き込まれた場合は、role="status"の要素を書き直さない', async () => {
    const { visible, status } = render()

    visible.textContent = '系列1 項目A 1'
    await advance(100)

    const observed = vi.fn()
    const observer = new MutationObserver(observed)
    observer.observe(status, { childList: true, subtree: true, characterData: true })

    visible.textContent = '系列1 項目A 1'
    await advance(100)

    expect(status.textContent).toBe('系列1 項目A 1')
    expect(observed).not.toHaveBeenCalled()
    observer.disconnect()
  })

  it('announceDelayで遅延を変えられる', async () => {
    const { visible, status } = render({ announceDelay: 300 })

    visible.textContent = '系列1 項目A 1'
    await advance(299)
    expect(status.textContent).toBe('')
    await advance(1)
    expect(status.textContent).toBe('系列1 項目A 1')
  })
})
