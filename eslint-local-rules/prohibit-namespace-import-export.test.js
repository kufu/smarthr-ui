/**
 * @fileoverview Tests for prohibit-namespace-import-export rule
 */

const { RuleTester } = require('eslint')
const rule = require('./prohibit-namespace-import-export')

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
})

ruleTester.run('prohibit-namespace-import-export', rule, {
  valid: [
    // 名前付きimport
    {
      code: `
        import { foo, bar as baz } from './foo'
      `,
    },

    // default import
    {
      code: `
        import foo from './foo'
      `,
    },

    // 副作用のみのimport
    {
      code: `
        import './foo'
      `,
    },

    // 名前付きの再export
    {
      code: `
        export { foo, bar as baz } from './foo'
      `,
    },

    // defaultを名前付きで再export
    {
      code: `
        export { default as foo } from './foo'
      `,
    },

    // 宣言のexport
    {
      code: `
        export const foo = 1
        export default foo
      `,
    },

    // 動的import(名前空間オブジェクトを受け取るが、検知の対象外)
    {
      code: `
        const load = () => import('./foo')
      `,
    },
  ],

  invalid: [
    // export *
    {
      code: `
        export * from './foo'
      `,
      errors: [{ messageId: 'exportAll', type: 'ExportAllDeclaration' }],
    },

    // export * as
    // HINT: export * と同じ ExportAllDeclaration だが、export * とは別のメッセージで1件だけ検知する
    {
      code: `
        export * as foo from './foo'
      `,
      errors: [{ messageId: 'exportNamespace', type: 'ExportAllDeclaration' }],
    },

    // export * as に文字列の名前を指定
    {
      code: `
        export * as 'foo-bar' from './foo'
      `,
      errors: [{ messageId: 'exportNamespace', type: 'ExportAllDeclaration' }],
    },

    // import * as
    {
      code: `
        import * as foo from './foo'
      `,
      errors: [{ messageId: 'importNamespace', type: 'ImportNamespaceSpecifier' }],
    },

    // default importとimport * asの併用
    {
      code: `
        import foo, * as bar from './foo'
      `,
      errors: [{ messageId: 'importNamespace', type: 'ImportNamespaceSpecifier' }],
    },

    // 同一ファイル内に複数ある場合は、それぞれ検知する
    {
      code: `
        import * as foo from './foo'
        export * from './bar'
        export * as qux from './qux'
        export { baz } from './baz'
      `,
      errors: [
        { messageId: 'importNamespace' },
        { messageId: 'exportAll' },
        { messageId: 'exportNamespace' },
      ],
    },
  ],
})
