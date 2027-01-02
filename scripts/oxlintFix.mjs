// oxlint の自動修正(--fix)を、修正が進まなくなるまで繰り返す
// HINT: oxlint の --fix は、1回の実行で1巡しか修正しない(ESLint は、修正が無くなるまで内部で繰り返す)。
// ある修正によって別のルールの修正が可能になる場合(import をまとめたあとに並べ替える、など)は、1回では直りきらない
//
// 使い方: node scripts/oxlintFix.mjs [--cwd <ディレクトリ>] <ファイル・ディレクトリ...>
// - 各パッケージの format:oxlint と、lint-staged から使う
// - --cwd: oxlint を実行するディレクトリ(リポジトリのルートからのパス)。省略した場合は、このスクリプトを実行したディレクトリ。
//   lint-staged はリポジトリのルートでコマンドを実行するため、パッケージのディレクトリを指定する
//   (実行するディレクトリの package.json を見るルール(storybook/no-uninstalled-addons)があるため、lint:oxlint と同じディレクトリで実行する)
// - 修正しきれない検知が残った場合は、その内容を表示して、終了コード 1 で終了する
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

const countDiagnostics = () => {
  const result = run(['--fix', '-f', 'json'], { encoding: 'utf8' })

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
  const current = countDiagnostics()

  if (current === 0) {
    process.exit(0)
  }

  // 検知の数が減らなくなったら、これ以上は自動では修正できない
  if (current >= previous) {
    break
  }

  previous = current
}

// 残った検知を、通常の形式で表示する
const result = run(['--fix'], { stdio: 'inherit' })

process.exit(result.status ?? 1)
