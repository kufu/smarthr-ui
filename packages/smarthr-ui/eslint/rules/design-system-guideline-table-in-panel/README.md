# smarthr-ui/design-system-guideline-table-in-panel

Panelの端に接しているTableに、rounded属性を指定することを促すルールです

## なぜ必要なのか

smarthr-uiの `Panel` は角丸を持ちますが、内部の要素を角丸の形に切り抜くことはしません。<br />
そのため `Table` がPanelの上端・下端に接していると、Tableの角だけがPanelの角丸からはみ出して表示されます。

```jsx
// Tableの四隅がPanelの角丸からはみ出す
<Panel>
  <Table>...</Table>
</Panel>
```

`Table` の `rounded` 属性を指定することで、Tableの角をPanelの角丸に合わせることができます。

```jsx
<Panel>
  <Table rounded="all">...</Table>
</Panel>
```

Panelに `overflow="hidden"` を指定して切り抜く方法は、a11y上の問題が発生する可能性があるため推奨しません。<br />
詳しくは [a11y-prohibit-overflow-hidden](https://github.com/kufu/tamatebako/tree/master/packages/eslint-plugin-smarthr/rules/a11y-prohibit-overflow-hidden) を参照してください。

## チェック内容

以下の条件をすべて満たす場合に検知します。

- `Table` で終わる名称の要素に `rounded` 属性が指定されていない
- その要素が、`Panel` もしくは `Base` で終わる名称の要素の上端・下端に接している
  - Panelの子要素のうち、最初もしくは最後に存在する場合に「接している」と判定します
  - Panelとの間に存在していてもよい要素は、`Stack` / `Scroller` / `Provider` で終わる名称の要素、Fragment、条件分岐(`&&`、三項演算子など)のみです
- Panelに `padding` 属性・ `overflow` 属性が指定されていない

### rounded属性に指定する値について

エラーメッセージには、現在の記述から判定した値(`all` / `top` / `bottom`)を表示します。

Tableの前後に存在する要素がすべて条件付きの場合、条件によってはTableが端に接します。<br />
この場合は条件に合わせて値を切り替えてください。

```jsx
// ページネーションが表示されない場合、Tableは上端にも接する
<Panel>
  <Stack>
    {showPagination && <Pagination />}
    <Table rounded={showPagination ? 'bottom' : 'all'}>...</Table>
  </Stack>
</Panel>
```

このルールは `rounded` 属性が指定されているかどうかのみを確認します。指定されている値が正しいかどうかは確認しません。

### 対象外になるケース

以下の場合、Tableの角がはみ出すかどうかを判定できないため対象外です。

- Table、もしくはPanelにスプレッド(`{...props}`)が指定されている
- Panelの `className` に角丸・overflow・paddingを調整するクラスが指定されている、もしくは文字列リテラル以外が指定されている
  - 例: `<Panel className="shr-rounded-b-none">`
- Panelとの間に、上記以外の要素(`Cluster`、`div` など)が存在する
- Panelとの間に存在する `Stack` などの `className` に、paddingを調整するクラスが指定されている
- `TabPanel` で終わる名称の要素(角丸を持つPanelではないため)

### 検知できないケース

- Tableが別のコンポーネントの内部に定義されている場合、そのコンポーネントを利用している側のPanelとの関係は判定できません
  ```jsx
  // UserList内部のTableがPanelの端に接していても、検知できない
  <Panel>
    <UserList />
  </Panel>
  ```
- 名称が `Table` で終わる独自のコンポーネントは検知しますが、そのコンポーネントが `rounded` 属性を受け取れるかどうかは判定できません。受け取れない場合は、内部のTableに `rounded` 属性を渡せるようにしてください

## rules

```js
{
  rules: {
    'smarthr-ui/design-system-guideline-table-in-panel': 'error', // 'warn', 'off'
  },
}
```

## ❌ Incorrect

```jsx
// Panelの上端・下端に接している
<Panel>
  <Table>...</Table>
</Panel>
```

```jsx
// Panelの下端に接している
<Panel>
  <Stack>
    <Heading>title</Heading>
    <Scroller>
      <Table>...</Table>
    </Scroller>
  </Stack>
</Panel>
```

```jsx
// 条件によってPanelの上端にも接する
<Panel>
  <Stack>
    {showPagination && <Pagination />}
    <Table>...</Table>
  </Stack>
</Panel>
```

## ✅ Correct

```jsx
<Panel>
  <Table rounded="all">...</Table>
</Panel>
```

```jsx
<Panel>
  <Stack>
    <Heading>title</Heading>
    <Scroller>
      <Table rounded="bottom">...</Table>
    </Scroller>
  </Stack>
</Panel>
```

```jsx
<Panel>
  <Stack>
    {showPagination && <Pagination />}
    <Table rounded={showPagination ? 'bottom' : 'all'}>...</Table>
  </Stack>
</Panel>
```

```jsx
// Panelにpaddingが指定されている場合、Tableは端に接しない
<Panel padding={1}>
  <Table>...</Table>
</Panel>
```

```jsx
// Panelの端に接していない
<Panel>
  <Heading>title</Heading>
  <Table>...</Table>
  <Pagination />
</Panel>
```
