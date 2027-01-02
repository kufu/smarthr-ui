// oxlint の自動修正(--fix)を、修正が進まなくなるまで繰り返し、違反が残っていないことを確かめる
// HINT: oxlint の --fix は、1回の実行で1巡しか修正しない(ESLint は、修正が無くなるまで内部で繰り返す)。
// - ある修正によって別のルールの修正が可能になる場合(import をまとめたあとに並べ替える、など)は、1回では直りきらない
// - ある修正が、別のルールの違反を新しく作る場合がある(import { FC } → import { type FC } に直した結果、
//   typescript/no-import-type-side-effects に違反する、など)。--fix つきの実行は、修正前のコードに対する検知しか報告しないため、
//   「残りが0件」でも、修正後のコードに違反が無いとは限らない。そのため、最後に --fix なしで検査し直している
//
// 使い方: node scripts/oxlintFix.mjs [--cwd <ディレクトリ>] <ファイル・ディレクトリ...>
// - 各パッケージの format:oxlint と、lint-staged から使う
// - --cwd: oxlint を実行するディレクトリ(リポジトリのルートからのパス)。省略した場合は、このスクリプトを実行したディレクトリ。
//   lint-staged はリポジトリのルートでコマンドを実行するため、パッケージのディレクトリを指定する
//   (実行するディレクトリの package.json を見るルール(storybook/no-uninstalled-addons)があるため、lint:oxlint と同じディレクトリで実行する)
// - 自動では修正できない違反が残った場合は、その内容を表示して、終了コード 1 で終了する(lint-staged では、コミットが中断される)
// - 提案扱いの修正(--fix-suggestions)は適用しない。意図と違う書き換えになりうるため、残った違反は手で直す
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const OXLINT_BIN = fileURLToPath(new URL('../node_modules/.bin/oxlint', import.meta.url))
const CONFIG = fileURLToPath(new URL('../oxlint.config.mts', import.meta.url))
// HINT: 通常は2〜3回で収束する。修正どうしが打ち消し合って終わらない場合に備えた上限
const MAX_RUNS = 10

const args = process.argv.slice(2)
const cwd =
  args[0] === '--cwd' ? fileURLToPath(new URL(`../${args[1]}/`, import.meta.url)) : process.cwd()
const targets = args[0] === '--cwd' ? args.slice(2) : args

if (targets.length === 0) {
  console.error('対象のファイル・ディレクトリを指定してください')
  process.exit(1)
}

const run = (args, options = {}) =>
  spawnSync(OXLINT_BIN, ['-c', CONFIG, ...args, ...targets], {
    cwd,
    maxBuffer: 256 * 1024 * 1024,
    ...options,
  })

// 検知の数を返す。fix が true の場合は、自動修正も行う(返すのは、その実行で修正できなかった検知の数)
const countDiagnostics = ({ fix }) => {
  const result = run([...(fix ? ['--fix'] : []), '-f', 'json'], { encoding: 'utf8' })

  if (result.error) {
    throw result.error
  }

  try {
    return JSON.parse(result.stdout).diagnostics.length
  } catch {
    // 設定の読み込みに失敗した場合など。oxlint の出力をそのまま表示する
    process.stderr.write(`${result.stdout}${result.stderr}`)
    process.exit(result.status ?? 1)
  }
}

let previous = Infinity

for (let i = 0; i < MAX_RUNS; i++) {
  let current = countDiagnostics({ fix: true })

  if (current === 0) {
    // HINT: 修正によって新しい違反が生まれていないことを、修正後のコードで確かめる
    current = countDiagnostics({ fix: false })

    if (current === 0) {
      process.exit(0)
    }

    // 新しい違反が生まれている。自動で修正できるものかもしれないため、もう一度 --fix を試す
    // (修正できなければ、次の実行で同じ数が残り、下の判定で終了する)
    previous = Infinity
  }

  // 検知の数が減らなくなったら、これ以上は自動では修正できない
  if (current >= previous) {
    break
  }

  previous = current
}

// 残った検知を、通常の形式で表示する
const result = run([], { stdio: 'inherit' })

// HINT: 終了コードは oxlint に合わせる(error が残っていれば 1。warn だけなら 0)
process.exit(result.status ?? 1)
