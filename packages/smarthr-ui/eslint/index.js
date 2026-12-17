'use strict'

// smarthr-ui に依存する ESLint ルール
// HINT: eslint-plugin-smarthr が、lint対象のファイルが利用している smarthr-ui からこのファイルを読み込み、同名のルールの実体として使う
// - smarthr-ui の変更とルールの変更を、smarthr-ui のリリースだけで同時に届けるための仕組み
// - 利用側が直接読み込むことは想定していない(ルール名・オプションのschemaは eslint-plugin-smarthr 側のものが使われる)
module.exports = {
  rules: {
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
    'best-practice-for-prohibit-import-smarthr-ui-local': require('./rules/best-practice-for-prohibit-import-smarthr-ui-local'),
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
  },
}
