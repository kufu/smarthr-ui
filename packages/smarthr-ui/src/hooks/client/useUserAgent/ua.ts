// HINT: ここで判定した値は、サーバでの描画時は必ずfalseになる。コンポーネントの描画で直接参照すると、
// 該当する端末ではサーバのHTMLと食い違いhydration errorになる。
// そのためこのファイルはuseUserAgentの内部に閉じ、外からはuseIsIOS・useIsMobileSafari経由でのみ参照する
const ua = typeof window !== 'undefined' ? window.navigator.userAgent.toLowerCase() : 'SSR'

const isIphone = ua.indexOf('iphone') !== -1
const isIpod = ua.indexOf('ipod') !== -1

export const isMobileSafari =
  (isIphone || isIpod) && ua.indexOf('safari') !== -1 && ua.indexOf('apple') !== -1

export const isIOS = isIphone || isIpod || ua.indexOf('ipad') !== -1
