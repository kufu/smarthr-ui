/**
 * @fileoverview export *・export * as・import * asを禁止するルール
 * @author SmartHR
 */

// HINT: ESLintのno-restricted-syntaxで指定していた内容を移している
// - oxlintにはno-restricted-syntaxが無いため、ESLintでもoxlintでも実行できる自前のルールにしている
// - ESTree(espree・typescript-eslint)では、export * from も export * as ns from も ExportAllDeclaration になる。
//   両者は exported の有無で区別する(export * as ns from の場合のみ、exported に ns が入る)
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
    return {
      ExportAllDeclaration(node) {
        context.report({
          node,
          messageId: node.exported ? 'exportNamespace' : 'exportAll',
        })
      },
      ImportNamespaceSpecifier(node) {
        context.report({ node, messageId: 'importNamespace' })
      },
    }
  },
}
