import '@testing-library/jest-dom/vitest'

// jsdom はレイアウトを計算しないため、ProseMirror (Tiptap) が
// scrollIntoView 経由で呼ぶ getClientRects / getBoundingClientRect が
// 環境によって未定義・空になり例外を投げる（テストの偽陽性の原因になる）。
// prosemirror の singleRect は getClientRects() が空だと getBoundingClientRect()
// にフォールバックするため、両方が常にダミー矩形を返すように上書きする。
const createFakeRect = () => ({
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  width: 0,
  height: 0,
  x: 0,
  y: 0,
  toJSON: () => ({}),
})

const installRectStubs = (proto) => {
  if (!proto) return

  const originalGetClientRects = proto.getClientRects
  proto.getClientRects = function getClientRects() {
    const rects = originalGetClientRects ? originalGetClientRects.call(this) : null
    // 実装があり中身が返る場合はそのまま使い、無い/空ならダミーを返す
    return rects && rects.length > 0 ? rects : [createFakeRect()]
  }

  const originalGetBoundingClientRect = proto.getBoundingClientRect
  proto.getBoundingClientRect = function getBoundingClientRect() {
    return originalGetBoundingClientRect
      ? originalGetBoundingClientRect.call(this)
      : createFakeRect()
  }
}

if (typeof Element !== 'undefined') installRectStubs(Element.prototype)
if (typeof Range !== 'undefined') installRectStubs(Range.prototype)

// ResizeObserver のモック
global.ResizeObserver = class ResizeObserver {
  constructor(callback) {
    this.callback = callback
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

// jsdom はレイアウトしないため交差は判定できずコールバックも発火しない。
// 交差の出入りを検証するテストは ToolbarTooltip.test.tsx で差し替えている
global.IntersectionObserver = class IntersectionObserver {
  constructor(callback) {
    this.callback = callback
  }
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}

// jsdom は実際のマウス位置を追跡できないため、本来 :hover は常にマッチしない。
// ToolbarTooltip 等は pointerenter/leave の状態と :hover の両方を見て「実際にまだ
// マウスが乗っているか」を判定しており、:hover が常に false だとテストで検証できない。
// jsdom v30以前は逆に :hover が常に true を返すバグ的挙動だったため、それに合わせて
// 固定する(pointerenter/leave 側の状態のみで判定されるのと実質同じになる)
if (typeof Element !== 'undefined') {
  const originalMatches = Element.prototype.matches
  Element.prototype.matches = function matches(selector) {
    if (selector === ':hover') return true
    return originalMatches.call(this, selector)
  }
}

// jsdom は innerText を実装していない。LiveRegion は見えている文を innerText で読むため、textContent で代用する
if (typeof HTMLElement !== 'undefined' && !('innerText' in HTMLElement.prototype)) {
  Object.defineProperty(HTMLElement.prototype, 'innerText', {
    configurable: true,
    get() {
      return this.textContent
    },
    set(value) {
      this.textContent = value
    },
  })
}
