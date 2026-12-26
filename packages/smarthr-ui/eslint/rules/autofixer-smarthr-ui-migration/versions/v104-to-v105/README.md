# smarthr-ui v104 → v105 移行ガイド

smarthr-ui v105 での破壊的変更に対応する移行ルールです。

**このバージョンには、コードの書き換えが必要な変更はありません。** そのため、このルールが検出・自動修正する項目はありません。

## 設定

```json
{
  "rules": {
    "smarthr-ui/autofixer-smarthr-ui-migration": ["error", { "from": "104", "to": "105" }]
  }
}
```

## 対応する変更

ありません。

## 対象外の変更（このバージョンでは対応しません）

### Reactの最低要求バージョンが19.2.0に引き上げ

`peerDependencies`の`react`/`react-dom`が`^19.0.0`から`^19.2.0`に変更されました。

React 19.0.x / 19.1.x を使用している場合は、smarthr-uiの更新より先に（または同時に）React 19.2.0以上へ更新してください。既にReact 19.2.0以上を使用している場合、対応は不要です。

```json
// Before
"dependencies": {
  "react": "^19.1.0",
  "react-dom": "^19.1.0"
}

// After
"dependencies": {
  "react": "^19.2.0",
  "react-dom": "^19.2.0"
}
```

依存バージョンの更新で対応する変更であり、ESLintでは検出できないため、このルールの対象外です。

## escape hatch className の変更はありません

`smarthr-ui-` で始まる className に変更はありません。CSS/SCSS/styled-components の修正は不要です。

## 参考

- [smarthr-ui v105.0.0 リリースノート](https://github.com/kufu/smarthr-ui/releases/tag/smarthr-ui-v105.0.0)
- [smarthr-ui PR #7590](https://github.com/kufu/smarthr-ui/pull/7590)（Reactの最低要求バージョン）
