const JSON5 = require('json5')
const path = require('path')
const fs = require('fs')

// tsconfig.json の compilerOptions.paths を読み込む
const loadReplacePaths = () => {
  const cwd = process.cwd()
  const eslintrc = (() => {
    let file = `${cwd}/.eslintrc.js`
    if (fs.existsSync(file)) {
      return require(file)
    }

    file = `${cwd}/.eslintrc`

    if (fs.existsSync(file)) {
      return JSON5.parse(fs.readFileSync(file))
    }

    return {}
  })()

  const tsconfigFile = `${cwd}/${eslintrc.parserOptions?.project || 'tsconfig.json'}`

  if (!fs.existsSync(tsconfigFile)) {
    throw new Error(`${tsconfigFile} を設置してください`)
  }

  const { compilerOptions } = JSON5.parse(fs.readFileSync(tsconfigFile))

  if (!compilerOptions || !compilerOptions.paths) {
    throw new Error('tsconfig.json の compilerOptions.paths に `"@/*": ["any_path/*"]` 形式でフロントエンドのroot dir を指定してください')
  }

  const regexp = /\*$/
  return Object.entries(compilerOptions.paths).reduce((prev, [key, values]) => {
    return {
      ...prev,
      [key.replace(regexp, '')]: values.map((v) => v.replace(regexp, '')),
    }
  }, {})
}

const loadRootPath = () => {
  const replacePaths = loadReplacePaths()
  const p = (replacePaths['@/'] || replacePaths['~/'] || [])[0]

  if (!p) {
    return ''
  }

  return path.resolve(`${process.cwd()}/${p.replace(/\/\*$/, '')}`)
}

let rootPath

/**
 * tsconfig.json の compilerOptions.paths から、フロントエンドのroot dir（`@/`・`~/` の対応先）を取得する
 *
 * HINT: lintを実行するディレクトリの tsconfig.json を読み込む。tsconfig.json、もしくは compilerOptions.paths が無い場合は例外を投げる。
 * このファイルの読み込み時に実行すると、root dirを必要としないルールまで読み込めなくなるため、
 * root dirを必要とするルールが実行されるとき（createの中）に呼び出すこと。
 * `@/` の対応先そのものが必要な場合だけ使い、パッケージの境界が分かればよい場合は getPackageRootPath を使うこと。
 *
 * @returns {string} root dirの絶対パス。'@/'・'~/' のどちらも設定されていない場合は空文字
 */
const getRootPath = () => {
  // 読み込みは初回のみ行い、結果を使い回す
  if (rootPath === undefined) {
    rootPath = loadRootPath()
  }

  return rootPath
}

// HINT: lint対象のファイルごとに package.json を探すと、ファイル数に比例してファイルシステムへのアクセスが増えるため、
// 辿ったディレクトリの結果を、プロセスが終了するまで保持する。
// エディタの拡張機能など、プロセスが残り続ける環境では、package.json を追加・削除しても、
// プロセスを再起動するまで結果に反映されない（意図した仕様。READMEにも記載している）
const packageRootPaths = new Map()

/**
 * ファイルが属するパッケージのroot dir（ファイルから祖先へ辿って、最初に package.json があるディレクトリ）を取得する
 *
 * HINT: lint対象のファイルの位置だけで決まるため、lintを実行するディレクトリや tsconfig.json の設定に依存しない。
 *
 * @param {string} filename - lint対象のファイルの絶対パス
 * @returns {string} パッケージのroot dirの絶対パス。package.json が見つからない場合は空文字
 */
const getPackageRootPath = (filename) => {
  if (!path.isAbsolute(filename)) {
    return ''
  }

  const visited = []
  let dir = path.dirname(filename)
  let result = ''

  while (true) {
    // 同じディレクトリのファイルを続けて処理するため、辿ったディレクトリの結果を使い回す
    if (packageRootPaths.has(dir)) {
      result = packageRootPaths.get(dir)
      break
    }

    visited.push(dir)

    if (fs.existsSync(path.join(dir, 'package.json'))) {
      result = dir
      break
    }

    const parent = path.dirname(dir)

    if (parent === dir) {
      break
    }

    dir = parent
  }

  visited.forEach((visitedDir) => packageRootPaths.set(visitedDir, result))

  return result
}

module.exports = { getRootPath, getPackageRootPath }
