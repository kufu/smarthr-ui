// リポジトリ専用のルールをまとめた plugin
// HINT: ESLint(eslint.config.mjs)と oxlint(oxlint.config.mts の jsPlugins)の両方から、local-rules/xxx として使う
module.exports = {
  meta: { name: 'local-rules' },
  rules: {
    'best-practice-for-functions-deps': require('./best-practice-for-functions-deps.js'),
    'best-practice-for-use-latest': require('./best-practice-for-use-latest.js'),
    'best-practice-for-use-layout-effect-ref': require('./best-practice-for-use-layout-effect-ref.js'),
    'prohibit-namespace-import-export': require('./prohibit-namespace-import-export.js'),
    'require-client': require('./require-client.js'),
  },
}
