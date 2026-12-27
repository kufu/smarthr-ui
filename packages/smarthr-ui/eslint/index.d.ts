type Severity = 'error' | 'warn' | 'off'

type Rule = {
  meta?: object

  create: (context: any) => any
}

type Plugin = {
  meta: {
    name: 'smarthr-ui'
    version: string
  }
  rules: Record<string, Rule>
  configs: {
    /** ESLint(flat config)用の推奨設定 */
    recommended: {
      name: string
      plugins: { 'smarthr-ui': Plugin }
      rules: Record<string, Severity>
    }
  }
}

declare const plugin: Plugin

export = plugin
