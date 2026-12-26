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
 * tsconfig.json の compilerOptions.paths から、フロントエンドのroot dirを取得する
 *
 * HINT: tsconfig.json、もしくは compilerOptions.paths が無い場合は例外を投げる。
 * このファイルの読み込み時に実行すると、root dirを必要としないルールまで読み込めなくなるため、
 * root dirを必要とするルールが実行されるとき（createの中）に呼び出すこと。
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

module.exports = { getRootPath }
