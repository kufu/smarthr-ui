'use client'
// HINT: このhookは外部公開されているため、安全のため use clientを残す

import { createContext, useContext } from 'react'

import type { CreatedMediaQueryTheme } from '../../../themes'

export type Environment = {
  mobile: boolean
  matches: Record<keyof CreatedMediaQueryTheme, boolean>
}

export const EnvironmentContext = createContext<Environment | null>(null)

// HINT: Environment.mobile は未指定の場合に画面幅から算出されるため、明示的に指定された値かどうかを区別できない。
// CSSのメディアクエリで表示を切り替えるコンポーネントが、明示された場合だけ表示を固定できるよう別のcontextで渡す
export const ExplicitMobileContext = createContext<boolean | undefined>(undefined)

/** EnvironmentProvider の environment で明示的に指定された mobile を返す。未指定の場合は undefined になる */
export const useExplicitMobile = () => useContext(ExplicitMobileContext)

export const useEnvironment = () => {
  const environment = useContext(EnvironmentContext)

  if (environment === null) {
    throw new Error('useEnvironment は EnvironmentProvider の内側で使用してください')
  }

  return environment
}
