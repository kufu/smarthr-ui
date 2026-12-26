# smarthr-ui v103 → v104 移行ガイド

smarthr-ui v104 での破壊的変更に対応する移行ルールです。

**このバージョンには、コードの書き換えが必要な変更はありません。** そのため、このルールが検出・自動修正する項目はありません。

## 設定

```json
{
  "rules": {
    "smarthr-ui/autofixer-smarthr-ui-migration": ["error", { "from": "103", "to": "104" }]
  }
}
```

## 対応する変更

ありません。

## 対象外の変更（このバージョンでは対応しません）

### チャートコンポーネントに、グラフとテーブルの表示切り替えが追加

v104の破壊的変更は、別パッケージ`@smarthr/smarthr-ui-charts`（v0.4.0）のチャートコンポーネントに対するものです。`smarthr-ui`本体のコンポーネントに破壊的変更はありません。

チャートを使用している場合、propsやコンポーネント名の変更は無いためコードの書き換えは不要ですが、見た目が変わるため表示確認をしてください。

- チャートの上部に、グラフ表示とテーブル表示を切り替えるコントロールが常に表示されます
- `title`は、canvas内の描画から、チャート上部のテキストとしての表示に変わります
- 上記の分だけ、同じ高さの領域に対してグラフ自体の描画領域が小さくなります

初期表示をテーブルにしたい場合は`defaultView="table"`、切り替えを検知したい場合は`onChangeView`を指定できます（どちらも任意です）。

## escape hatch className の変更はありません

`smarthr-ui-` で始まる className に変更はありません。CSS/SCSS/styled-components の修正は不要です。

## 参考

- [smarthr-ui v104.0.0 リリースノート](https://github.com/kufu/smarthr-ui/releases/tag/smarthr-ui-v104.0.0)
- [smarthr-ui PR #7203](https://github.com/kufu/smarthr-ui/pull/7203)（Charts）
