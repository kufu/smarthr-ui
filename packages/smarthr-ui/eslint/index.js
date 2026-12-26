'use strict'

const { version } = require('../package.json')

// smarthr-ui に依存する ESLint ルールと、その推奨設定
// HINT: smarthr-ui の変更とルールの変更を、smarthr-ui のリリースだけで同時に届けるため、smarthr-ui 自身が公開する
// - 利用側は、configs.recommended(ESLint)・configs.oxlint(oxlint)を自身の設定に取り込んで使う
// - 使い方は eslint/README.md を参照
const PLUGIN_NAME = 'smarthr-ui'

const rules = {
    'a11y-clickable-element-has-text': require('./rules/a11y-clickable-element-has-text'),
    'a11y-form-control-in-form': require('./rules/a11y-form-control-in-form'),
    'a11y-heading-in-sectioning-content': require('./rules/a11y-heading-in-sectioning-content'),
    'a11y-help-link-with-support-href': require('./rules/a11y-help-link-with-support-href'),
    'a11y-input-has-name-attribute': require('./rules/a11y-input-has-name-attribute'),
    'a11y-input-in-form-control': require('./rules/a11y-input-in-form-control'),
    'a11y-prohibit-checkbox-or-radio-in-table-cell': require('./rules/a11y-prohibit-checkbox-or-radio-in-table-cell'),
    'a11y-prohibit-input-placeholder': require('./rules/a11y-prohibit-input-placeholder'),
    'a11y-prohibit-sectioning-content-in-form': require('./rules/a11y-prohibit-sectioning-content-in-form'),
    'a11y-prohibit-useless-sectioning-fragment': require('./rules/a11y-prohibit-useless-sectioning-fragment'),
    'a11y-scroller-has-tabindex': require('./rules/a11y-scroller-has-tabindex'),
    'a11y-trigger-has-button': require('./rules/a11y-trigger-has-button'),
    'autofixer-smarthr-ui-migration': require('./rules/autofixer-smarthr-ui-migration'),
    'best-practice-for-button-element': require('./rules/best-practice-for-button-element'),
    'best-practice-for-consecutive-definition-list': require('./rules/best-practice-for-consecutive-definition-list'),
    'best-practice-for-default-props': require('./rules/best-practice-for-default-props'),
    'best-practice-for-interactive-element': require('./rules/best-practice-for-interactive-element'),
    'best-practice-for-layouts': require('./rules/best-practice-for-layouts'),
    'best-practice-for-object-props': require('./rules/best-practice-for-object-props'),
    'best-practice-for-remote-trigger-dialog': require('./rules/best-practice-for-remote-trigger-dialog'),
    'best-practice-for-response-message': require('./rules/best-practice-for-response-message'),
    'best-practice-for-text-component': require('./rules/best-practice-for-text-component'),
    'component-name': require('./rules/component-name'),
    'design-system-guideline-bulk-action-row-button': require('./rules/design-system-guideline-bulk-action-row-button'),
    'design-system-guideline-prefer-panel': require('./rules/design-system-guideline-prefer-panel'),
    'design-system-guideline-prohibit-dialog-button-icon': require('./rules/design-system-guideline-prohibit-dialog-button-icon'),
    'design-system-guideline-prohibit-disabled-while-pending': require('./rules/design-system-guideline-prohibit-disabled-while-pending'),
    'design-system-guideline-prohibit-double-icons': require('./rules/design-system-guideline-prohibit-double-icons'),
    'design-system-guideline-prohibit-information-panel-in-white-bg': require('./rules/design-system-guideline-prohibit-information-panel-in-white-bg'),
    'design-system-guideline-prohibit-input-affix-interactive-element': require('./rules/design-system-guideline-prohibit-input-affix-interactive-element'),
    'design-system-guideline-table-in-panel': require('./rules/design-system-guideline-table-in-panel'),
    'require-safe-browser-translation': require('./rules/require-safe-browser-translation'),
  }

// ルールごとの重大度
// HINT: ルールを新しく追加する場合は warn で導入し、問題がなければ error に変更する
// - error で追加すると、smarthr-ui の更新だけで利用側の lint が失敗するようになるため
const SEVERITIES = {
  'a11y-clickable-element-has-text': 'error',
  'a11y-form-control-in-form': 'error',
  'a11y-heading-in-sectioning-content': 'error',
  'a11y-help-link-with-support-href': 'error',
  'a11y-input-has-name-attribute': 'error',
  'a11y-input-in-form-control': 'error',
  'a11y-prohibit-checkbox-or-radio-in-table-cell': 'error',
  'a11y-prohibit-input-placeholder': 'error',
  'a11y-prohibit-sectioning-content-in-form': 'error',
  'a11y-prohibit-useless-sectioning-fragment': 'error',
  'a11y-scroller-has-tabindex': 'error',
  'a11y-trigger-has-button': 'error',
  'autofixer-smarthr-ui-migration': 'off', // バージョンの移行時に、利用側がオプションを指定して実行する
  'best-practice-for-button-element': 'error',
  'best-practice-for-consecutive-definition-list': 'error',
  'best-practice-for-default-props': 'error',
  'best-practice-for-interactive-element': 'error',
  'best-practice-for-layouts': 'error',
  'best-practice-for-object-props': 'error',
  'best-practice-for-remote-trigger-dialog': 'error',
  'best-practice-for-response-message': 'off',
  'best-practice-for-text-component': 'error',
  'component-name': 'error',
  'design-system-guideline-bulk-action-row-button': 'error',
  'design-system-guideline-prefer-panel': 'warn', // TODO: 2026/12にwarn導入。問題なければerrorに変更予定
  'design-system-guideline-prohibit-dialog-button-icon': 'error',
  'design-system-guideline-prohibit-disabled-while-pending': 'error',
  'design-system-guideline-prohibit-double-icons': 'off',
  'design-system-guideline-prohibit-information-panel-in-white-bg': 'error',
  'design-system-guideline-prohibit-input-affix-interactive-element': 'error',
  'design-system-guideline-table-in-panel': 'warn', // TODO: 2026/12にwarn導入。問題なければerrorに変更予定
  'require-safe-browser-translation': 'warn', // TODO: 2026/11にwarn導入。問題なければerrorに変更予定
}

const toRuleConfigs = (prefix, toSeverity) =>
  Object.fromEntries(Object.keys(rules).map((name) => [`${prefix}/${name}`, toSeverity(name)]))

const recommendedRules = {
  ...toRuleConfigs(PLUGIN_NAME, (name) => SEVERITIES[name]),
  // HINT: これらのルールは、以前は eslint-plugin-smarthr が smarthr/xxx として提供していた
  // - 移行期間中、eslint-plugin-smarthr は同名のルールを「実行されると必ずエラーになる案内用のルール」として残し、
  //   eslint-config-smarthr・oxlint-config-smarthr がそれらを有効にしている(この設定の取り込み忘れに気づけるようにするため)
  // - この設定を取り込んだ場合は不要になるため、無効にする
  // - FIXME: eslint-plugin-smarthr から案内用のルールが削除されたら、この指定も削除する
  ...toRuleConfigs('smarthr', () => 'off'),
}

const plugin = {
  meta: { name: PLUGIN_NAME, version },
  rules,
}

plugin.configs = {
  // ESLint(flat config)用
  recommended: {
    name: `${PLUGIN_NAME}/recommended`,
    plugins: { [PLUGIN_NAME]: plugin },
    rules: recommendedRules,
  },
  // oxlint 用(oxlint の設定の extends に指定する)
  // HINT: oxlint は、読み込まれていないプラグインのルールを設定すると、無効(off)の指定でもエラーにする
  // - smarthr/xxx を無効にしているため、oxlint-config-smarthr と併せて利用する必要がある
  oxlint: {
    jsPlugins: [{ name: PLUGIN_NAME, specifier: 'smarthr-ui/eslint' }],
    rules: recommendedRules,
  },
}

module.exports = plugin
