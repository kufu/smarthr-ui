/**
 * @fileoverview export *・export * as・import * asを禁止するルール
 * @author SmartHR
 */

// HINT: ESLintのno-restricted-syntaxで指定していた3つのセレクタを、そのまま移している
// - oxlintにはno-restricted-syntaxが無いため、ESLintでもoxlintでも実行できる自前のルールにしている
// - espree・typescript-eslintのASTでは、export * as ns from も ExportAllDeclaration になる。
//   そのため、exportNamespaceのセレクタには一致せず、exportAllとして検知される
const SELECTORS = {
  exportAll: 'ExportAllDeclaration',
  exportNamespace: 'ExportNamedDeclaration[specifiers.0.type="ExportNamespaceSpecifier"]',
  importNamespace: 'ImportNamespaceSpecifier',
}

module.exports = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'export *・export * as・import * asを禁止する',
      category: 'Best Practices',
      recommended: true,
    },
    schema: [],
    messages: {
      exportAll: 'export * は使用できません。明示的なexportを使用してください。',
      exportNamespace:
        'export * as は使用できません。個別にimportしてオブジェクトを構築してください。',
      importNamespace: 'import * as は使用できません。個別にimportしてください。',
    },
  },

  create(context) {
    const handlers = {}

    for (const [messageId, selector] of Object.entries(SELECTORS)) {
      handlers[selector] = (node) => {
        context.report({ node, messageId })
      }
    }

    return handlers
  },
}
