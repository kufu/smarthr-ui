const assert = require('node:assert')
const fs = require('node:fs')
const path = require('node:path')
const { describe, it } = require('node:test')

const { ESLint } = require('eslint')

const plugin = require('..')
const oxlintConfig = require('../oxlint')
const { version } = require('../../package.json')

const ruleNames = Object.keys(plugin.rules)

describe('smarthr-ui/eslint', () => {
  it('package.json の exports で、smarthr-ui/eslint と smarthr-ui/oxlint を公開している', () => {
    const packageDir = path.join(__dirname, '..', '..')
    const { exports: packageExports } = require('../../package.json')

    for (const [entry, expected] of [
      ['./eslint', plugin],
      ['./oxlint', oxlintConfig],
    ]) {
      const { types, default: main } = packageExports[entry]

      assert.strictEqual(require(path.join(packageDir, main)), expected, entry)
      assert.ok(fs.existsSync(path.join(packageDir, types)), entry)
    }
  })

  it('プラグインの名前とバージョンを公開している', () => {
    assert.deepStrictEqual(plugin.meta, { name: 'smarthr-ui', version })
  })

  it('rules ディレクトリにあるルールを、すべて公開している', () => {
    const dirs = fs
      .readdirSync(path.join(__dirname, '..', 'rules'), { withFileTypes: true })
      .filter((dirent) => dirent.isDirectory())
      .map(({ name }) => name)

    assert.deepStrictEqual(ruleNames, dirs.sort())
  })

  for (const [configName, { rules }] of [
    ['smarthr-ui/eslint の configs.recommended', plugin.configs.recommended],
    ['smarthr-ui/oxlint', oxlintConfig],
  ]) {
    describe(configName, () => {

      it('公開しているすべてのルールに、重大度を設定している', () => {
        for (const name of ruleNames) {
          assert.match(String(rules[`smarthr-ui/${name}`]), /^(error|warn|off)$/, name)
        }
      })

      it('公開していないルールを設定していない', () => {
        assert.deepStrictEqual(
          Object.keys(rules).filter((name) => name.startsWith('smarthr-ui/')).sort(),
          ruleNames.map((name) => `smarthr-ui/${name}`),
        )
      })

      // HINT: oxlint は、プラグインに存在しないルールを設定すると、無効(off)の指定でも設定の読み込みに失敗する。
      // eslint-plugin-smarthr が持つのは移行した32ルールの案内用ルールだけのため、新しく追加したルールを無効にしてはいけない
      it('eslint-plugin-smarthr から移行した32ルールだけを、smarthr/xxx の名前で無効にしている', () => {
        const legacyNames = Object.keys(rules).filter((name) => name.startsWith('smarthr/'))

        assert.strictEqual(legacyNames.length, 32)

        for (const name of legacyNames) {
          assert.strictEqual(rules[name], 'off', name)
          assert.ok(ruleNames.includes(name.slice('smarthr/'.length)), name)
        }
      })

      it('smarthr-ui/xxx と smarthr/xxx 以外を設定していない', () => {
        assert.deepStrictEqual(
          Object.keys(rules).filter((name) => !/^smarthr(-ui)?\//.test(name)),
          [],
        )
      })
    })
  }

  it('smarthr-ui/oxlint は、smarthr-ui/eslint をプラグインとして読み込む', () => {
    assert.deepStrictEqual(oxlintConfig.jsPlugins, [{ name: 'smarthr-ui', specifier: 'smarthr-ui/eslint' }])
  })

  it('configs.recommended を ESLint の設定に取り込むと、smarthr-ui/xxx のルールで検知できる', async () => {
    const eslint = new ESLint({
      overrideConfigFile: true,
      overrideConfig: [
        { languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } } },
        plugin.configs.recommended,
      ],
    })
    const [result] = await eslint.lintText('const Foo = () => <DropdownTrigger>ほげ</DropdownTrigger>', {
      filePath: path.join(__dirname, 'index.fixture.js'),
    })

    assert.deepStrictEqual(
      result.messages.map(({ ruleId }) => ruleId),
      ['smarthr-ui/a11y-trigger-has-button'],
    )
  })
})
