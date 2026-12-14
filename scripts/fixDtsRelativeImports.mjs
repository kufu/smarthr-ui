// 型定義ファイル(.d.ts)の相対 import / export に、拡張子を補うスクリプト。
//
// 各パッケージは package.json で "type": "module" を宣言しているため、利用側の
// moduleResolution が nodenext / node16 の場合、型定義は ESM として扱われる。ESM では相対パスに
// 拡張子(ディレクトリの場合は /index.js)の明記が必須だが、tsc は src の書き方のまま出力するため、
// 拡張子の無い指定が解決できず、export が any になったり存在しない扱いになったりする。
// JS 側は rollup が拡張子付きのパスに書き換えているため、型定義だけをここで合わせる。
//
// 使い方: node scripts/fixDtsRelativeImports.mjs <dir> [<dir> ...]
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'

import ts from 'typescript'

const HAS_EXTENSION_REGEX = /\.(?:[cm]?js|json|css)$/

const collectDtsFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name)

    if (entry.isDirectory()) {
      return entry.name === 'node_modules' ? [] : collectDtsFiles(fullPath)
    }

    return entry.name.endsWith('.d.ts') ? [fullPath] : []
  })

const isFile = (filePath) => existsSync(filePath) && statSync(filePath).isFile()

// 相対パスの指定を、拡張子付きの指定に変換する。変換できない場合は null を返す
const resolveSpecifier = (file, specifier) => {
  const base = path.resolve(path.dirname(file), specifier)

  // HINT: bundler と同じく、同名のファイルとディレクトリが両方ある場合はファイルを優先する
  if (isFile(`${base}.d.ts`)) {
    return `${specifier}.js`
  }

  if (isFile(path.join(base, 'index.d.ts'))) {
    return `${specifier.replace(/\/$/, '')}/index.js`
  }

  return null
}

// import / export / import() 型 / declare module の、モジュール指定の文字列リテラルを集める
const collectSpecifierNodes = (sourceFile) => {
  const nodes = []

  const visit = (node) => {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      nodes.push(node.moduleSpecifier)
    } else if (
      ts.isImportTypeNode(node) &&
      ts.isLiteralTypeNode(node.argument) &&
      ts.isStringLiteral(node.argument.literal)
    ) {
      nodes.push(node.argument.literal)
    } else if (ts.isModuleDeclaration(node) && ts.isStringLiteral(node.name)) {
      nodes.push(node.name)
    }

    ts.forEachChild(node, visit)
  }

  visit(sourceFile)

  return nodes
}

const fixFile = (file) => {
  const source = readFileSync(file, 'utf8')
  const sourceFile = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true)
  const unresolved = []
  const replacements = []

  for (const node of collectSpecifierNodes(sourceFile)) {
    const specifier = node.text

    if (!/^\.\.?(?:\/|$)/.test(specifier) || HAS_EXTENSION_REGEX.test(specifier)) {
      continue
    }

    const fixed = resolveSpecifier(file, specifier)

    if (fixed === null) {
      unresolved.push(specifier)
    } else {
      // HINT: 引用符を除いた中身だけを置き換える
      replacements.push({
        start: node.getStart(sourceFile) + 1,
        end: node.getEnd() - 1,
        text: fixed,
      })
    }
  }

  if (replacements.length > 0) {
    // HINT: 位置がずれないよう、後ろから置き換える
    const result = replacements
      .sort((a, b) => b.start - a.start)
      .reduce((acc, { start, end, text }) => acc.slice(0, start) + text + acc.slice(end), source)

    writeFileSync(file, result)
  }

  return { fixedCount: replacements.length, unresolved }
}

const dirs = process.argv.slice(2)

if (dirs.length === 0) {
  console.error('使い方: node scripts/fixDtsRelativeImports.mjs <dir> [<dir> ...]')
  process.exit(1)
}

let fixedCount = 0
const errors = []

for (const dir of dirs) {
  if (!existsSync(dir)) {
    errors.push(`${dir}: ディレクトリが存在しません`)
    continue
  }

  for (const file of collectDtsFiles(dir)) {
    const result = fixFile(file)

    fixedCount += result.fixedCount
    result.unresolved.forEach((specifier) => {
      errors.push(`${file}: '${specifier}' の解決先(.d.ts)が見つかりません`)
    })
  }
}

// HINT: 解決できない指定を残すと、nodenext / node16 の利用側で型が壊れたまま公開されてしまうため、
// ビルドを失敗させて気づけるようにする
if (errors.length > 0) {
  console.error(errors.join('\n'))
  process.exit(1)
}

console.log(`型定義の相対パス ${fixedCount} 箇所に拡張子を補いました (${dirs.join(', ')})`)
