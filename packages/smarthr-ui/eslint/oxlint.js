'use strict'

const plugin = require('./index')

// oxlint 用の推奨設定(oxlint の設定の extends に指定する)
// HINT: ルールと重大度は、ESLint 用の推奨設定(index.js の configs.recommended)と同じものを使う
// - oxlint は、読み込まれていないプラグインのルールを設定すると、無効(off)の指定でも設定の読み込みに失敗する
//   - smarthr/xxx を無効にしているため、oxlint-config-smarthr と併せて利用する必要がある
module.exports = {
  jsPlugins: [{ name: plugin.meta.name, specifier: 'smarthr-ui/eslint' }],
  rules: plugin.configs.recommended.rules,
}
