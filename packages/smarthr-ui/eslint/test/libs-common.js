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
    // HINT: ファイルが属するパッケージ（最も近い package.json）を境界にするため、tsconfig.json を読み込まない
    it('tsconfig.json が無くても実行できる', () => {
      assert.strictEqual(runInDirectory(directories.noTsconfig, 'a11y-prohibit-sectioning-content-in-form', []), 'ok')
    })
    it('compilerOptions.paths が無くても実行できる', () => {
      assert.strictEqual(runInDirectory(directories.noPaths, 'a11y-prohibit-sectioning-content-in-form', []), 'ok')
    })
  })

  describe('getPackageRootPath', () => {
    const { getPackageRootPath } = require('../libs/common')
    const dir = createDirectory()
    const packageDir = path.join(dir, 'EntryForm', 'project')
    const nestedPackageDir = path.join(packageDir, 'packages', 'nested')

    fs.mkdirSync(path.join(nestedPackageDir, 'src'), { recursive: true })
    fs.mkdirSync(path.join(packageDir, 'src', 'Form'), { recursive: true })
    fs.writeFileSync(path.join(packageDir, 'package.json'), '{}')
    fs.writeFileSync(path.join(nestedPackageDir, 'package.json'), '{}')

    after(() => fs.rmSync(dir, { recursive: true, force: true }))

    it('ファイルから祖先へ辿って、最初に package.json があるディレクトリを返す', () => {
      assert.strictEqual(getPackageRootPath(path.join(packageDir, 'src', 'Form', 'Any.tsx')), packageDir)
      assert.strictEqual(getPackageRootPath(path.join(packageDir, 'Any.tsx')), packageDir)
    })
    it('ネストしたパッケージのファイルは、そのパッケージのディレクトリを返す', () => {
      assert.strictEqual(getPackageRootPath(path.join(nestedPackageDir, 'src', 'Any.tsx')), nestedPackageDir)
    })
    it('存在しないディレクトリのファイルでも、祖先の package.json を見つける', () => {
      assert.strictEqual(getPackageRootPath(path.join(packageDir, 'src', 'not-exists', 'Any.tsx')), packageDir)
    })
    it('絶対パスでない場合は、空文字を返す', () => {
      assert.strictEqual(getPackageRootPath('<input>'), '')
    })
  })

  describe('autofixer-smarthr-ui-migration', () => {
    // HINT: smarthrUiAliasオプションを読み込む移行ルールが範囲に含まれる場合のみ、tsconfig.json を読み込む（読み込めなくても例外にはしない）。
    // このテストは、オプションを読み込む v97→v98 の移行ルールに依存している。
    // v97→v98 を削除する場合は、オプションを読み込む別のversionに変更すること（該当するversionが無くなった場合は、このdescribeごと削除する）
    const options = { from: '97', to: '98' }

    it('smarthrUiAliasを指定しない場合、tsconfig.json が無くても実行できる', () => {
      assert.strictEqual(runInDirectory(directories.noTsconfig, 'autofixer-smarthr-ui-migration', [options]), 'ok')
    })
    // HINT: tsconfig.json を読み込めない場合は、パスの一部による判定に任せる
    it('smarthrUiAliasを指定した場合、tsconfig.json が無くても実行できる', () => {
      assert.strictEqual(
        runInDirectory(directories.noTsconfig, 'autofixer-smarthr-ui-migration', [{ ...options, smarthrUiAlias: '@/components/smarthr-ui' }]),
        'ok',
      )
    })
    it('smarthrUiAliasを指定した場合、compilerOptions.paths が無くても実行できる', () => {
      assert.strictEqual(
        runInDirectory(directories.noPaths, 'autofixer-smarthr-ui-migration', [{ ...options, smarthrUiAlias: '@/components/smarthr-ui' }]),
        'ok',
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
