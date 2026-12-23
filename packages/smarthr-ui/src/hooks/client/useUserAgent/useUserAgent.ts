import { useSyncExternalStore } from 'react'

import { isIOS, isMobileSafari } from './ua'

// HINT: UAはブラウザでしか判定できないため、サーバでの描画時は必ずfalseになる。
// 判定結果を最初の描画からそのまま使うと、該当する端末ではサーバのHTMLと食い違いhydration errorになる。
// useSyncExternalStoreを使い、hydration中はサーバと同じ値(false)で描画し、直後に実際の判定結果を反映する。
// hydrationを伴わない描画(CSRなど)では、最初から実際の判定結果が使われる
// 判定結果(ua.ts)を描画で直接参照すると同じ問題が再発するため、ua.tsはこのディレクトリの外に公開しない
const subscribe = () => () => {}
const getServerSnapshot = () => false
const getIsIOS = () => isIOS
const getIsMobileSafari = () => isMobileSafari

export const useIsIOS = () => useSyncExternalStore(subscribe, getIsIOS, getServerSnapshot)
export const useIsMobileSafari = () =>
  useSyncExternalStore(subscribe, getIsMobileSafari, getServerSnapshot)
