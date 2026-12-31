# smarthr-ui/best-practice-for-response-message

ResponseMessageコンポーネントの適切な使用を促すルールです。現時点では、見出しやラベルで使用することを禁止します。

## ルールの詳細

ResponseMessageは、APIの実行結果やフィードバックメッセージを表示するためのコンポーネントです。見出しやフォームのラベルでの使用には適していません。

### 禁止される使用箇所

- **Heading系コンポーネントのchildren**: `<Heading>`、`<PageHeading>`、`<h1>`～`<h6>`
- **FormControlのlabel属性**: `<FormControl label={...} />`
- **Fieldsetのlegend属性**: `<Fieldset legend={...} />`
- **label要素のchildren**: `<label>`
- **legend要素のchildren**: `<legend>`

## なぜResponseMessageを禁止するのか

### 本来の目的との不一致

ResponseMessageはAPIの実行結果やユーザーアクションへのフィードバックを表示するためのコンポーネントです。見出しやラベルは通常APIレスポンスとは関係なく使用されるため、用途が異なります。

見出しやラベルにアイコンを表示したい場合は、以下の方法を検討してください：

- 見出し: `<Heading icon={...}>`のicon属性、または`smarthr-ui/Text`
- FormControlのラベル: `<FormControl label={{ text: '...', icon: ... }}>`のlabel.icon属性
- Fieldsetの凡例: `<Fieldset legend={{ text: '...', icon: ... }}>`のlegend.icon属性

### セマンティクスの問題

ResponseMessageには成功・エラー・警告などの意味が含まれており、構造的な見出しやラベルに不適切な意味を付加してしまいます。

## 自動修正（auto-fixer）

このルールには自動修正機能が実装されています。`--fix`オプションを使用することで、不適切なResponseMessageの使用を適切な形式に自動変換できます。

### 自動修正の動作

- **Heading/PageHeading**: `icon`属性を追加し、ResponseMessageの内容を展開
- **FormControl/Fieldset**: `label`/`legend`属性をオブジェクト形式に変換し、`icon`プロパティを追加
- **h1-h6/label/legend要素**: ResponseMessageを`<Text icon={...}>`に置き換え
- **icon.gap**: 未指定（Textコンポーネントのデフォルト値0.25が使用されます）
- **import**: 自動修正後のコードが利用するアイコン（`FaCircleInfoIcon` など）と `Text` がimportされていない場合、smarthr-uiのimport文に追加。smarthr-uiのimport文が無い場合は、ResponseMessageをimportしているモジュールのパスの末尾が `smarthr-ui`（例: `@/components/parts/smarthr-ui`）であれば、そのimport文に追加

### 自動修正されないケース

以下の場合は、元の表示や内容を保ったまま変換できないため、自動修正されません。エラーの報告のみ行うため、手動で対応してください。

- 既に`icon`属性が設定されている（意図的な設定と判断します）
- `label`/`legend`属性の値がResponseMessageだけではない（ResponseMessage以外の要素や、オブジェクト形式の他のプロパティがある）
- ResponseMessageが、Heading/PageHeadingの直接の子要素ではない
- ResponseMessageの`status`属性が静的に決まらない（`status={kind}` など）
- ResponseMessageに`status`以外の属性が指定されている
- ResponseMessageに子要素がない
- 利用するコンポーネントをimportできない（smarthr-uiのimport文が無く、ResponseMessageのimport元もパスの末尾が `smarthr-ui` のモジュールではない、同じ名前の別の変数が存在する）

## rules

```js
{
  rules: {
    'smarthr-ui/best-practice-for-response-message': 'error', // 'warn', 'off'
  },
}
```

## ❌ Incorrect

```jsx
// Heading系のchildren内
<Heading>
  <ResponseMessage status="success">Xxxx</ResponseMessage>
</Heading>

<h1>
  <ResponseMessage status="info">Hoge</ResponseMessage>
</h1>

<PageHeading>
  <ResponseMessage status="warning">Fuga</ResponseMessage>
</PageHeading>

// FormControlのlabel属性
<FormControl
  label={<ResponseMessage status="success">Foo</ResponseMessage>}
>
  <Input />
</FormControl>

// Fieldsetのlegend属性
<Fieldset
  legend={<ResponseMessage status="info">Bar</ResponseMessage>}
>
  <RadioButton name="option">オプション1</RadioButton>
</Fieldset>

// label要素のchildren内
<label>
  <ResponseMessage status="success">Foo</ResponseMessage>
</label>

// legend要素のchildren内
<legend>
  <ResponseMessage status="warning">Bar</ResponseMessage>
</legend>
```

## ✅ Correct

```jsx
// Heading系コンポーネントの場合はicon属性を使用
<Heading icon={<FaCircleCheckIcon />}>Xxxx</Heading>

<PageHeading icon={<FaCircleInfoIcon />}>Hoge</PageHeading>

// 生のheading要素の場合はTextを使用
<h1>
  <Text icon={<FaCircleInfoIcon />}>Fuga</Text>
</h1>

// FormControlの場合はlabel.icon属性を使用
<FormControl label={{ text: 'Foo', icon: <FaCircleCheckIcon /> }}>
  <Input />
</FormControl>

// Fieldsetの場合はlegend.icon属性を使用
<Fieldset legend={{ text: 'Bar', icon: <WarningIcon /> }}>
  <RadioButton name="option">オプション1</RadioButton>
</Fieldset>

// 生のlabel/legend要素の場合はTextを使用
<label>
  <Text icon={<FaCircleInfoIcon />}>Foo</Text>
</label>

// legend要素は直接利用せず、Fieldsetのlegend属性を利用する
<Fieldset legend={{ text: 'Bar', icon: <FaCircleExclamationIcon /> }} />

// ResponseMessageは結果表示に使用
<div>
  <ResponseMessage status="success">
    データを保存しました
  </ResponseMessage>
</div>

<section>
  <Heading>Xxxx</Heading>
  <ResponseMessage status="error">
    エラーが発生しました
  </ResponseMessage>
</section>
```
