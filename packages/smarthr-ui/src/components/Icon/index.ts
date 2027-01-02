// oxlint-disable-next-line local-rules/prohibit-namespace-import-export -- FaIconから202個のアイコンをexport
export * from './FaIcon'
// HINT: smarthr-uiは型を公開APIとして提供しない方針のため、Props型はexportしない。
// アイコンに渡せるpropsの型が必要な場合はComponentPropsWithRef<ReturnType<typeof generateIcon>>で導出する
/** @public */
export { generateIcon } from './generateIcon'

/** @public */
export { FilterIcon } from './FilterIcon'
/** @public */
export { SparklesIcon } from './SparklesIcon'
/** @public */
export { WarningIcon } from './WarningIcon'

export { LanguageIcon } from './LanguageIcon'
export { OpenInNewTabIcon } from './OpenInNewTabIcon'
export { StatusIcon } from './client'
