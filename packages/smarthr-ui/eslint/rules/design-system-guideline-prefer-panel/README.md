# smarthr-ui/design-system-guideline-prefer-panel

Panelと同等のスタイルを直接指定している要素に対して、smarthr-uiの `Panel` コンポーネントの利用を促すルールです

## なぜ必要なのか

白背景・角丸の領域は、classの指定だけでもPanelと同じ見た目を再現できます。

```jsx
<div className="shr-rounded-m shr-bg-white shr-shadow-layer-1">...</div>
```

しかし `Panel` は見た目以外の対応も含んでいます。

- 強制カラーモード(`forced-colors`)では背景色・影が表示されないため、枠線を表示して領域の境界を示す
- ハイコントラスト設定(`prefers-contrast: more`)の場合に枠線を表示する

classを直接指定した要素にはこれらの対応が含まれないため、強制カラーモードでは領域の境界がわからなくなります。<br />
また、今後Panelに追加される対応も反映されません。

```jsx
<Panel radius="s">...</Panel>
```

## チェック内容

以下の条件をすべて満たす要素を検知します。

- 領域を表すhtmlの要素である
  - 対象: `div` `section` `article` `aside` `nav` `main` `header` `footer` `ul` `ol` `li` `dl` `dt` `dd` `p` `figure` `form`
  - インタラクティブな要素(`a`、`button`、`label` など)やフォーム部品は対象外です。それぞれ専用のコンポーネントを利用してください
  - 子要素を持てない要素(`img`、`hr` など)、SVGの要素、テーブルの要素(`td` など)、インラインの要素(`span` など)は、Panelへの置き換えに適さないため対象外です
- `className` に `bg-white` が指定されている
- `className` に `rounded-m` もしくは `rounded-l` が指定されている

### classのprefixについて

classのprefixは変わる可能性があるため、特定のprefixに依存せず判定します。以下はすべて対象です。

- prefixなし: `bg-white`
- `xxx-` 形式(tailwindcss v3): `shr-bg-white`、`shr-rte-bg-white` など
- `xxx:` 形式(tailwindcss v4): `shr:bg-white` など

`xxx:` 形式のprefixは `hover:` などの修飾子と区別できないため、`className` に指定されているすべてのclassが同じ `xxx:` から始まる場合のみprefixとして扱います。ただし、`hover:`・`md:`・`dark:` などのtailwindcssが標準で提供している修飾子は、prefixとして扱いません。

独自に定義した修飾子（`sp:` など）は、すべてのclassが同じ修飾子から始まる場合にprefixとして扱われ、誤検知になります。その場合は `eslint-disable-next-line` で無効にしてください。

prefixを利用せず、かつsmarthr-uiのtailwindcssの設定を利用していない場合、`rounded-l` は「左側のみの角丸」を表すため誤検知になります。その場合はこのルールを無効にしてください。

### classNameの指定方法について

`className` は文字列のほか、テンプレートリテラルの文字列部分も確認します。

テンプレートリテラルの式(`${}`)、三項演算子、論理演算子(`&&`、`||`、`??`)の中に存在するclassは、条件によって適用されない場合があるため確認しません。

テンプレートリテラルの式に隣接している文字列(`` `shr-rounded-m${suffix}` `` の `shr-rounded-m` など)は、式の値と連結されて別のclassになる場合があるため確認しません。<br />
ただし `` `shr-rounded-m${selected ? ' shr-outline' : ''}` `` のように、式が取り得る文字列すべてが空白で区切られている場合は確認します。

### Panelの属性への置き換え

エラーメッセージには、現在の記述から判定した属性を表示します。

| className | Panelの属性 |
| --- | --- |
| `rounded-l` | 指定不要(デフォルト) |
| `rounded-m` | `radius="s"` |
| `shadow-layer-1` | 指定不要(デフォルト) |
| `shadow-layer-N` | `layer={N}` |
| 影の指定なし | `layer={0}` |
| `p-N` | `padding={N}` |
| `px-N` `py-N` | `padding={{ block: N, inline: N }}` |
| div以外の要素 | `as="要素名"` |

`section`、`article`、`aside`、`nav` を `as` 属性に指定したPanelは、内部の `Heading` の見出しレベルを1段階深くします。<br />
これらの要素を置き換える場合は、意図した見出しレベルになっているか確認してください。

余白は、Panelの `padding` 属性で指定できる値(`0` `0.25` `0.5` `0.75` `1` `1.25` `1.5` `2` `2.5` `3` `3.5` `4` `8`)のみ置き換えます。<br />
それ以外の値(`p-5`、`p-[10px]` など)や、`pt-N` などの一方向のみの余白は、Panelの `className` にそのまま指定してください。

important(`!shr-p-1`、`shr:p-1!` など)が指定された余白がある場合、`padding` 属性に置き換えると見た目が変わる可能性があるため、余白は置き換えません。

枠線を常に表示している場合(`shr-border-shorthand` など)も対象です。枠線のclassは、Panelの `className` にそのまま指定してください。

```jsx
<Panel radius="s" layer={0} className="shr-border-shorthand">...</Panel>
```

### 対象外になるケース

- 白以外の背景色・透過が指定されている場合(`shr-bg-white-darken`、`shr-bg-white/80` など)
- Panelと異なる角丸が指定されている場合(`shr-rounded-s`、`shr-rounded-full`、`shr-rounded-t-m` など)
- 修飾子付きのclassのみで指定されている場合(`hover:shr-bg-white`、`sp:shr-rounded-m`、`shr:hover:bg-white` など)
- コンポーネントの `className` に指定されている場合(`<Center className="shr-bg-white shr-rounded-m">` など)
- 背景色・角丸のclassが条件によって適用されない場合(`className={active ? 'shr-bg-white shr-rounded-m' : ''}` など)

### 検知できないケース

- classが変数・関数の結果として渡されている場合
  ```jsx
  const boxClassName = 'shr-rounded-m shr-bg-white'

  // 検知できない
  <div className={boxClassName}>...</div>
  ```
- `tv`(tailwind-variants)などで定義したclassを指定している場合

## rules

```js
{
  rules: {
    'smarthr-ui/design-system-guideline-prefer-panel': 'error', // 'warn', 'off'
  },
}
```

## ❌ Incorrect

```jsx
<div className="shr-rounded-m shr-bg-white shr-shadow-layer-1">...</div>
```

```jsx
// 影を指定していない場合も対象
<div className="shr-p-1 shr-bg-white shr-rounded-l">...</div>
```

```jsx
// 枠線を指定している場合も対象
<dl className="shr-border-shorthand shr-rounded-m shr-bg-white">...</dl>
```

```jsx
<div className={`shr-bg-white shr-rounded-m ${selected ? 'shr-outline' : ''}`}>...</div>
```

## ✅ Correct

```jsx
<Panel radius="s">...</Panel>
```

```jsx
<Panel layer={0} padding={1}>...</Panel>
```

```jsx
<Panel as="dl" radius="s" layer={0} className="shr-border-shorthand">...</Panel>
```

```jsx
// 背景色・角丸のどちらかのみの場合は対象外
<div className="shr-bg-white shr-p-1">...</div>
```
