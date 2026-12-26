'use strict'

// eslint-plugin-smarthr が提供していたルール名(smarthr/xxx)を、smarthr-ui が公開するルール名(smarthr-ui/xxx)に置換するスクリプト
// HINT: 設定ファイルのルールの指定と、eslint-disable などのコメントが対象
// - 対象は smarthr-ui に移行したルールのみ。それ以外の smarthr/xxx は、引き続き eslint-plugin-smarthr が提供するため置換しない
// - oxlint の設定で使われる eslint-plugin-smarthr/xxx の形式も置換する
//
// 使い方: node node_modules/smarthr-ui/eslint/migrate-rule-names.js [--dry-run] <ファイル・ディレクトリ...>
const fs = require('fs')
const path = require('path')

const plugin = require('./index')

const TARGET_EXTENSIONS = /\.(?:[cm]?[jt]sx?|jsonc?)$/
const IGNORED_DIRECTORIES = new Set(['node_modules', '.git', 'dist', 'build', 'coverage', '.next', '.turbo'])

// smarthr-ui に移行したルール名(推奨設定が smarthr/xxx の名前で無効にしているもの)
const movedRuleNames = Object.keys(plugin.configs.recommended.rules)
  .filter((name) => name.startsWith('smarthr/'))
  .map((name) => name.slice('smarthr/'.length))
  // HINT: 前方一致する別のルール名を先に置換しないよう、長い名前から照合する
  .sort((a, b) => b.length - a.length)

const RULE_NAME_REGEX = new RegExp(
  `(?<![\\w/@-])(?:eslint-plugin-smarthr|smarthr)/(${movedRuleNames.join('|')})(?![\\w-])`,
  'g',
)

const replaceRuleNames = (source) => {
  let count = 0
  const replaced = source.replace(RULE_NAME_REGEX, (_, name) => {
    count += 1

    return `${plugin.meta.name}/${name}`
  })

  return { replaced, count }
}

const collectFiles = (target) => {
  const stat = fs.statSync(target)

  if (stat.isFile()) {
    return [target]
  }

  return fs.readdirSync(target, { withFileTypes: true }).flatMap((dirent) => {
    const child = path.join(target, dirent.name)

    if (dirent.isDirectory()) {
      return IGNORED_DIRECTORIES.has(dirent.name) ? [] : collectFiles(child)
    }

    return dirent.isFile() && TARGET_EXTENSIONS.test(dirent.name) ? [child] : []
  })
}

const run = (args) => {
  const dryRun = args.includes('--dry-run')
  const targets = args.filter((arg) => arg !== '--dry-run')

  if (targets.length === 0) {
    throw new Error('置換するファイル・ディレクトリを指定してください(例: node node_modules/smarthr-ui/eslint/migrate-rule-names.js src eslint.config.mjs)')
  }

  const results = []

  for (const file of targets.flatMap(collectFiles)) {
    const source = fs.readFileSync(file, 'utf8')
    const { replaced, count } = replaceRuleNames(source)

    if (count > 0) {
      if (!dryRun) {
        fs.writeFileSync(file, replaced)
      }

      results.push({ file, count })
    }
  }

  return { dryRun, results }
}

module.exports = { replaceRuleNames, run }

if (require.main === module) {
  const { dryRun, results } = run(process.argv.slice(2))

  for (const { file, count } of results) {
    console.log(`${file}: ${count}`)
  }

  const total = results.reduce((sum, { count }) => sum + count, 0)

  console.log(`${results.length} ファイル、${total} 箇所を${dryRun ? '置換します(--dry-run のため、ファイルは変更していません)' : '置換しました'}`)
}
