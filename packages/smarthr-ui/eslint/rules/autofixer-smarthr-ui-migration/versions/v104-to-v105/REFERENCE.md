# v104-to-v105 実装リファレンス

このドキュメントは v104-to-v105 移行ルールの実装に関する開発者向けの参考資料です。

v104-to-v105 は v103-to-v104 と同じ「チェッカーを持たない空のモジュール」パターンです。属性リネーム等の実装パターンは [v102-to-v103/REFERENCE.md](../v102-to-v103/REFERENCE.md) を参照してください。

## 実装パターン

### 依存バージョンの要件変更は、空のモジュール + README.mdで案内する

v105の破壊的変更は`peerDependencies`のReactバージョン要件の引き上げ（`^19.0.0` → `^19.2.0`）のみです。対応は`package.json`の更新であり、ESLintが検査するソースコードには現れないため、`createCheckers`は空のオブジェクトを返します。

```javascript
module.exports = {
  messages: {},

  createCheckers() {
    return {}
  },
}
```

空のモジュールを登録する理由（`skippedVersion`/`unsupportedVersion`を出さないため）は [v103-to-v104/REFERENCE.md](../v103-to-v104/REFERENCE.md) を参照してください。

### 空のモジュールかどうかの判断基準

リリースノートの BREAKING CHANGES を1件ずつ確認し、すべてが以下のいずれかに該当する場合のみ空のモジュールにします。

- 依存パッケージ・実行環境の要件変更（React、Node.js等のバージョン）
- 見た目・挙動のみの変更で、利用側のコードに書き換える箇所が無いもの
- smarthr-ui本体ではない別パッケージの変更で、利用側のコードに書き換える箇所が無いもの

1件でも利用側のコードの書き換えが必要な変更があれば、自動修正または検出のみのチェッカーを実装します（[v102-to-v103/REFERENCE.md](../v102-to-v103/REFERENCE.md)、[v97-to-v98/REFERENCE.md](../v97-to-v98/REFERENCE.md)）。

## テストケース設計

### valid（エラーにならない）

- 単独指定（`{ from: "104", to: "105" }`）で何も報告されないこと
- 空のモジュールが連続する指定（`{ from: "103", to: "105" }`）で`unsupportedVersion`にならないこと
- 前のversionと併せて指定した場合（`{ from: "102", to: "105" }`）に`skippedVersion`が出ないこと

### invalid（エラーになる）

- ありません（空配列をexportする）
