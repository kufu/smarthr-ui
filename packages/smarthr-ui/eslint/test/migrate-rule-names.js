const assert = require('node:assert')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { afterEach, beforeEach, describe, it } = require('node:test')

const { replaceRuleNames, run } = require('../migrate-rule-names')

describe('migrate-rule-names', () => {
  describe('replaceRuleNames', () => {
    it('smarthr-ui に移行したルール名を、smarthr-ui/xxx に置換する', () => {
      const { replaced, count } = replaceRuleNames(`
// eslint-disable-next-line smarthr/a11y-input-in-form-control, smarthr/a11y-prohibit-input-placeholder
/* eslint-disable smarthr/component-name -- 理由 */
const rules = { 'smarthr/best-practice-for-layouts': 'off', "smarthr/autofixer-smarthr-ui-migration": ['error', { from: '104', to: '105' }] }
`)

      assert.strictEqual(count, 5)
      assert.strictEqual(
        replaced,
        `
// eslint-disable-next-line smarthr-ui/a11y-input-in-form-control, smarthr-ui/a11y-prohibit-input-placeholder
/* eslint-disable smarthr-ui/component-name -- 理由 */
const rules = { 'smarthr-ui/best-practice-for-layouts': 'off', "smarthr-ui/autofixer-smarthr-ui-migration": ['error', { from: '104', to: '105' }] }
`,
      )
    })

    it('oxlint の設定で使われる eslint-plugin-smarthr/xxx の形式も置換する', () => {
      const { replaced, count } = replaceRuleNames(`{ "eslint-plugin-smarthr/a11y-trigger-has-button": "off" }`)

      assert.strictEqual(count, 1)
      assert.strictEqual(replaced, `{ "smarthr-ui/a11y-trigger-has-button": "off" }`)
    })

    it('eslint-plugin-smarthr が引き続き提供するルール名は置換しない', () => {
      const source = `
// eslint-disable-next-line smarthr/require-i18n-text, smarthr/trim-props
const rules = { 'smarthr/best-practice-for-date': 'off', 'eslint-plugin-smarthr/require-barrel-import': 'off' }
`

      assert.deepStrictEqual(replaceRuleNames(source), { replaced: source, count: 0 })
    })

    it('置換済みのルール名、URL、ルール名を一部に含む別の文字列は置換しない', () => {
      const source = `
// eslint-disable-next-line smarthr-ui/component-name
// https://github.com/kufu/tamatebako/tree/master/packages/eslint-plugin-smarthr/rules/component-name
// https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/component-name
const a = 'smarthr/component-name-extra'
const b = '@smarthr/component-name'
`

      assert.deepStrictEqual(replaceRuleNames(source), { replaced: source, count: 0 })
    })

    it('前方一致する別のルール名を、短い方の名前で置換しない', () => {
      // a11y-input-in-form-control と a11y-input-has-name-attribute のように、途中まで一致するルール名がある
      const { replaced } = replaceRuleNames(`'smarthr/a11y-prohibit-sectioning-content-in-form', 'smarthr/a11y-prohibit-useless-sectioning-fragment'`)

      assert.strictEqual(
        replaced,
        `'smarthr-ui/a11y-prohibit-sectioning-content-in-form', 'smarthr-ui/a11y-prohibit-useless-sectioning-fragment'`,
      )
    })
  })

  describe('run', () => {
    let dir

    beforeEach(() => {
      dir = fs.mkdtempSync(path.join(os.tmpdir(), 'migrate-rule-names-'))
      fs.mkdirSync(path.join(dir, 'src', 'node_modules', 'pkg'), { recursive: true })
      fs.writeFileSync(path.join(dir, 'src', 'a.tsx'), `// eslint-disable-next-line smarthr/component-name\n`)
      fs.writeFileSync(path.join(dir, 'src', 'b.ts'), `export const b = 1\n`)
      fs.writeFileSync(path.join(dir, 'src', 'c.md'), `smarthr/component-name\n`)
      fs.writeFileSync(path.join(dir, 'src', 'node_modules', 'pkg', 'd.js'), `// eslint-disable-next-line smarthr/component-name\n`)
      fs.writeFileSync(path.join(dir, 'eslint.config.mjs'), `export default [{ rules: { 'smarthr/component-name': 'off', 'smarthr/a11y-trigger-has-button': 'off' } }]\n`)
    })

    afterEach(() => {
      fs.rmSync(dir, { recursive: true, force: true })
    })

    const read = (...paths) => fs.readFileSync(path.join(dir, ...paths), 'utf8')

    it('指定したファイル・ディレクトリ配下の対象ファイルを置換する', () => {
      const { results } = run([path.join(dir, 'src'), path.join(dir, 'eslint.config.mjs')])

      assert.deepStrictEqual(
        results.map(({ file, count }) => [path.relative(dir, file), count]),
        [
          [path.join('src', 'a.tsx'), 1],
          ['eslint.config.mjs', 2],
        ],
      )
      assert.strictEqual(read('src', 'a.tsx'), `// eslint-disable-next-line smarthr-ui/component-name\n`)
      assert.strictEqual(read('eslint.config.mjs'), `export default [{ rules: { 'smarthr-ui/component-name': 'off', 'smarthr-ui/a11y-trigger-has-button': 'off' } }]\n`)
      // 対象外の拡張子・node_modules 配下は置換しない
      assert.strictEqual(read('src', 'c.md'), `smarthr/component-name\n`)
      assert.strictEqual(read('src', 'node_modules', 'pkg', 'd.js'), `// eslint-disable-next-line smarthr/component-name\n`)
    })

    it('--dry-run を指定した場合、ファイルを変更せずに対象を返す', () => {
      const { dryRun, results } = run(['--dry-run', path.join(dir, 'src')])

      assert.strictEqual(dryRun, true)
      assert.strictEqual(results.length, 1)
      assert.strictEqual(read('src', 'a.tsx'), `// eslint-disable-next-line smarthr/component-name\n`)
    })

    it('対象を指定していない場合はエラーにする', () => {
      assert.throws(() => run([]), /置換するファイル・ディレクトリを指定してください/)
    })
  })
})
