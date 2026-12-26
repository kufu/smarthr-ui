# smarthr-ui/a11y-clickable-element-has-text

ButtonやAnchor,Link コンポーネントなどクリック可能（クリッカブル）な要素にテキストを設定することを促すルールです。

## なぜクリッカブルな要素にテキストが必要なのか

スクリーンリーダーなどの一部のブラウザで**クリックした対象物が何であるか？という情報が欠落することを防ぐ**目的があります。  
閲覧可能なUI上では十分な情報が存在していても、テキスト読み上げなどでは情報が不足することがあるため、**クリックすることで起きる内容を説明する必要があります。**

## 適切なテキストの設定方法について

基本的にはchildrenにテキストを設定してください。

```jsx
<button>アクション</button>
```

変数を設定した場合もテキストを設定したものとして扱われます

```jsx
<AnyAnchor>{hoge}</AnyAnchor>
```

変数をテキストを設定したものとして扱うのは、子要素として設定した場合です。`onClick` などの属性に設定した変数は対象になりません。

```jsx
// テキストが設定されていないためエラー
<button onClick={save}><svg aria-hidden="true" /></button>
```

ただし、代替テキスト用の属性（`text`、`alt`、`aria-label`、`aria-labelledby`）は例外です。これらの属性に変数を設定した場合は、テキストを設定したものとして扱われます。

```jsx
// 代替テキスト用の属性に変数が設定されているのでOK
<button aria-label={label}><Icon /></button>
<button onClick={save}><Icon alt={alt} /></button>
```

改行・空白のみのテキストや、コメントのみの式（`{/* comment */}`）は、テキストを設定したものとして扱いません。

```jsx
// テキストが設定されていないためエラー
<button onClick={save}>
  <Icon />
</button>
```

### 画像、もしくはそれに類する要素の場合

画像要素の場合は `alt` 等、代替テキストを設定してください。

```jsx
// 代替テキストを設定した画像を含むためOK
<AnyLink>
  <XxxImage alt="fuga" />
</AnyLink>
```

svg要素など、画像ではないが画像として扱いたい要素の場合、`role="img"` `aria-label="任意の文字列"` を指定することで**代替テキストが設定された画像**と同等に扱われるようになります。

```jsx
// svgだが代替テキストを設定した画像として扱うためOK
<AnyButton>
  <svg role="img" aria-label="HOGE">...</svg>
</AnyButton>
```

### 対象要素がそもそもテキストを内包している場合

a, button要素を拡張したコンポーネントがテキストを適切に内包している場合、childrenを設定しない状態で利用すればこのルールはcorrectとして扱います。

```jsx
// childrenが存在しないため、コンポーネントがテキストを内包しているものとして扱うのでOK
<HogeAnchor />
```

またchildrenにわたすコンポーネントがテキストを内包している場合、childrenに渡すコンポーネントの名称のsuffixが `Text`、`Message`、`Localizer` のいずれかになっていれば、correctとして扱われます。

```jsx
// children内に XxxText 形式のコンポーネントが渡されているのでOK
<AnyLink>
  <HogeText />
</AnyLink>
```

childrenにわたすコンポーネントの名称を変更することが難しい場合、lintのoptionとして `componentsWithText` に配列として完全一致するコンポーネント名を設定すれば、そのコンポーネントはテキストを含むものとして扱われます。

```jsx
// componentsWithText: ['Hoge'] を設定している場合
// Hogeコンポーネントはテキストを含むものとして扱われるのでOK
<XxxButton>
  <Hoge />
</XxxButton>
```

### Tooltip がアクセシブルネームを設定する場合

`type="label"` を指定した Tooltip は、子の要素に `aria-labelledby` を設定し、`message` をその要素のアクセシブルネームにします。そのため、`type="label"` を指定した Tooltip の直接の子は、テキストを設定したものとして扱われます。

```jsx
// type="label" の Tooltip の message がアクセシブルネームになるためOK
<Tooltip type="label" message="編集">
  <Button>
    <FaPencilIcon />
  </Button>
</Tooltip>
```

次の場合は、テキストを設定したものとして扱いません。

- `type` が `label` ではない場合（未指定の場合を含む）
- `type` に変数を設定している場合（`type={type}`）
- Tooltip の直接の子ではない場合

```jsx
// Tooltip の直接の子ではないためエラー
<Tooltip type="label" message="編集">
  <span>
    <Button>
      <FaPencilIcon />
    </Button>
  </span>
</Tooltip>
```

## rules

```js
{
  rules: {
    'smarthr-ui/a11y-clickable-element-has-text': [
      'error', // 'warn', 'off'
      // {
      //   componentsWithText: ['AnyComponentName'],
      // },
    ]
  },
}
```

## ❌ Incorrect

```jsx
// テキストとみなされるものがchildrenに存在しないためNG
<XxxAnchor>
  <Xxx />
</XxxAnchor>
<XxxLink>
  <Yyy />
</XxxLink>
<XxxButton>
  <Zzz />
</XxxButton>
<XxxAnchor>
  <XxxTextYyyy />
</XxxAnchor>
```

## ✅ Correct

```jsx
// テキストがchildrenに含まれるためOK
<XxxAnchor>
  Hoge
</XxxAnchor>
```
```jsx
// テキスト以外が同時に含まれている場合もOK
<XxxLink>
  <YyyIcon />
  Fuga
</XxxLink>
```
```jsx
// 画像・Iconの場合、代替テキストが指定されていればテキストを含むものとして扱われるためOK
<XxxButton>
  <YyyImage alt="fuga" />
</XxxButton>
```

```jsx
// childrenが存在しないコンポーネントの場合、テキストを内包するものとして扱われるためOK
<YyyAnchor />
```

```jsx
// childrenに含むコンポーネント名が、TextがsuffixになっているためOK
<XxxAnchor>
  <XxxText />
</XxxAnchor>
```

```jsx
// componentsWithText: ['Hoge'] を設定している場合
// Hogeコンポーネントはテキストを含むものとして扱われるのでOK
<XxxButton>
  <Hoge />
</XxxButton>
```
