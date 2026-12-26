type Severity = 'error' | 'warn' | 'off'

/** oxlint 用の推奨設定(oxlint の設定の extends に指定する) */
declare const config: {
  jsPlugins: Array<{ name: string; specifier: string }>
  rules: Record<string, Severity>
}

export = config
