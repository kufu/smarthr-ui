const assert = require('node:assert')
const { execFileSync } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { after, describe, it } = require('node:test')

// HINT: libs/common.js は実行ディレクトリの tsconfig.json を読み込むため、
// 実行ディレクトリを変えた別プロセスでルールを実行して確認する
const INDEX_PATH = path.resolve(__dirname, '../index.js')

const runInDirectory = (cwd, ruleName, options) => {
  const script = `
    const { rules } = require(${JSON.stringify(INDEX_PATH)})
    const context = {
      options: ${JSON.stringify(options)},
      filename: ${JSON.stringify(path.join(cwd, 'src/Any.tsx'))},
      getFilename() { return this.filename },
      getSourceCode() { return {} },
      sourceCode: {},
      report() {},
    }
    try {
      rules[${JSON.stringify(ruleName)}].create(context)
      process.stdout.write('ok')
    } catch (e) {
      process.stdout.write('error: ' + e.message)
    }
  `

  return execFileSync(process.execPath, ['-e', script], { cwd, encoding: 'utf8' })
}

describe('libs/common', () => {
  const createDirectory = (tsconfig) => {
    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'smarthr-ui-eslint-')))

    if (tsconfig) {
      fs.writeFileSync(path.join(dir, 'tsconfig.json'), JSON.stringify(tsconfig))
    }

    return dir
  }

  const directories = {
    noTsconfig: createDirectory(),
    noPaths: createDirectory({ compilerOptions: {} }),
    withPaths: createDirectory({ compilerOptions: { paths: { '@/*': ['./src/*'] } } }),
  }

  after(() => {
    Object.values(directories).forEach((dir) => fs.rmSync(dir, { recursive: true, force: true }))
  })

  describe('tsconfig.json の paths 設定を必要としないルール', () => {
    it('tsconfig.json が無くても実行できる', () => {
      assert.strictEqual(runInDirectory(directories.noTsconfig, 'a11y-trigger-has-button', []), 'ok')
    })
    it('compilerOptions.paths が無くても実行できる', () => {
      assert.strictEqual(runInDirectory(directories.noPaths, 'a11y-trigger-has-button', []), 'ok')
    })
  })

  describe('a11y-prohibit-sectioning-content-in-form', () => {
    it('tsconfig.json が無い場合、ルールの実行時に例外になる', () => {
      assert.match(runInDirectory(directories.noTsconfig, 'a11y-prohibit-sectioning-content-in-form', []), /^error: .*tsconfig\.json を設置してください$/)
    })
    it('compilerOptions.paths が無い場合、ルールの実行時に例外になる', () => {
      assert.match(runInDirectory(directories.noPaths, 'a11y-prohibit-sectioning-content-in-form', []), /^error: tsconfig\.json の compilerOptions\.paths に/)
    })
    it('compilerOptions.paths がある場合、実行できる', () => {
      assert.strictEqual(runInDirectory(directories.withPaths, 'a11y-prohibit-sectioning-content-in-form', []), 'ok')
    })
  })

  describe('autofixer-smarthr-ui-migration', () => {
    // HINT: smarthrUiAliasオプションを読み込む移行ルールが範囲に含まれる場合のみ、tsconfig.json を読み込む。
    // このテストは、オプションを読み込む v97→v98 の移行ルールに依存している。
    // v97→v98 を削除する場合は、オプションを読み込む別のversionに変更すること（該当するversionが無くなった場合は、このdescribeごと削除する）
    const options = { from: '97', to: '98' }

    it('smarthrUiAliasを指定しない場合、tsconfig.json が無くても実行できる', () => {
      assert.strictEqual(runInDirectory(directories.noTsconfig, 'autofixer-smarthr-ui-migration', [options]), 'ok')
    })
    it('smarthrUiAliasを指定した場合、tsconfig.json が無いとルールの実行時に例外になる', () => {
      assert.match(
        runInDirectory(directories.noTsconfig, 'autofixer-smarthr-ui-migration', [{ ...options, smarthrUiAlias: '@/components/smarthr-ui' }]),
        /^error: .*tsconfig\.json を設置してください$/,
      )
    })
    it('smarthrUiAliasを指定しても、オプションを読み込まない移行ルールだけの場合は、tsconfig.json が無くても実行できる', () => {
      assert.strictEqual(
        runInDirectory(directories.noTsconfig, 'autofixer-smarthr-ui-migration', [{ from: '102', to: '103', smarthrUiAlias: '@/components/smarthr-ui' }]),
        'ok',
      )
    })
    it('smarthrUiAliasを指定した場合、compilerOptions.paths があれば実行できる', () => {
      assert.strictEqual(
        runInDirectory(directories.withPaths, 'autofixer-smarthr-ui-migration', [{ ...options, smarthrUiAlias: '@/components/smarthr-ui' }]),
        'ok',
      )
    })
  })
})
