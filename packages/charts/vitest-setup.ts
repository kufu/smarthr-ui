// jsdomにResizeObserverがないためモックする
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// act() を使うテストで React の警告が出ないようにする
globalThis.IS_REACT_ACT_ENVIRONMENT = true

// jsdomはinnerTextを実装していない。LiveRegionは見える側の文をinnerTextで読むため、textContentで代用する
if (!('innerText' in HTMLElement.prototype)) {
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
