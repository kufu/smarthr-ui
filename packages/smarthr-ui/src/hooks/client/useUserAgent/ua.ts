// HINT: 判定結果はuseUserAgent.tsのhook経由でのみ参照する(理由はuseUserAgent.tsを参照)
const ua = typeof window !== 'undefined' ? window.navigator.userAgent.toLowerCase() : 'SSR'

const isIphone = ua.indexOf('iphone') !== -1
const isIpod = ua.indexOf('ipod') !== -1

export const isMobileSafari =
  (isIphone || isIpod) && ua.indexOf('safari') !== -1 && ua.indexOf('apple') !== -1

export const isIOS = isIphone || isIpod || ua.indexOf('ipad') !== -1
