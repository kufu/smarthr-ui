# smarthr-ui v105 → v106 移行ガイド

smarthr-ui v106 での破壊的変更に対応する移行ルールです。

## 設定

```json
{
  "rules": {
    "smarthr-ui/autofixer-smarthr-ui-migration": ["error", { "from": "105", "to": "106" }]
  }
}
```

## 対応する変更

### 1. 一部のアイコンを削除（代替あり）

以下のアイコンが削除されました。代替のアイコンに置き換えてください。

| 削除されたアイコン | 代替のアイコン |
|---|---|
| `FaChevronDownIcon` | `FaAngleDownIcon` |
| `FaChevronLeftIcon` | `FaAngleLeftIcon` |
| `FaChevronRightIcon` | `FaAngleRightIcon` |
| `FaPenIcon` | `FaPencilIcon` |
| `FaPenToSquareIcon` | `FaPencilIcon` |
| `FaUserLargeIcon` | `FaUserIcon` |

**Before:**

```tsx
import { Button, FaPenIcon } from 'smarthr-ui'

const EditButton = () => <Button prefix={<FaPenIcon />}>編集</Button>
```

**After:**

```tsx
import { Button, FaPencilIcon } from 'smarthr-ui'

const EditButton = () => <Button prefix={<FaPencilIcon />}>編集</Button>
```

**自動修正:** ✅ 可能（importと、同じファイル内で参照している箇所をまとめて置き換えます）

ただし、以下の場合は検出のみです。手動で修正してください。

- `export { FaPenIcon } from 'smarthr-ui'` のように、importせずにre-exportしている場合（`smarthrUiAlias` に一致するファイルを除く）
- 代替のアイコンと同じ名前の、別の変数やimportがファイル内にある場合

アイコンの形が変わるため、置き換え後に表示を確認してください。

#### `smarthrUiAlias` を指定している場合

`smarthrUiAlias` を指定すると、aliasのパスからimportしている箇所も置き換えます。これに合わせて、`smarthrUiAlias` に一致するファイル（smarthr-uiをre-exportしているファイル）では、公開している名前も代替のアイコンの名前に置き換えます。

```tsx
// Before（aliasのファイル）
import { FaPenIcon } from 'smarthr-ui'
export { FaPenIcon }

// After
import { FaPencilIcon } from 'smarthr-ui'
export { FaPencilIcon }
```

aliasのファイルと、aliasからimportしているファイルの両方に、自動修正を実行してください。片方だけに実行すると、importが解決できなくなります。

次の場合は、手動で確認・修正してください。

- aliasのファイルが、代替のアイコンと同じ名前で、smarthr-ui以外のもの（独自のコンポーネントなど）を公開している場合は、検出のみです
- aliasのファイルが、smarthr-ui以外から `export * from './custom'` の形で再公開している場合、その中に置き換え先と同じ名前（`FaPencilIcon`・`Accordion`・`Panel`・`Groupbox` など）があっても検出できません。自動修正で追加された `export { FaPencilIcon }` が優先され、aliasからその名前をimportしている箇所が、独自のものではなくsmarthr-uiのものを参照するようになります。自動修正の前に、`export *` の再公開元に同じ名前が無いかを確認してください
- aliasのファイルが、オブジェクトのプロパティなど `export { ... }` 以外の形で公開している名前は、置き換えません

### 2. `FaFloppyDiskIcon` を削除（代替なし）

代替のアイコンはありません。別のアイコンを使用するか、アイコンを使わない表現に変更してください。

**自動修正:** ❌ 検出のみ

### 3. `AccordionPanel` 系のコンポーネントをリネーム

`AccordionPanel` は内部で `Panel` を利用していないため、実態に合わせて名前が変更されました。props・挙動・見た目に変更はありません。

| 変更前 | 変更後 |
|---|---|
| `AccordionPanel` | `Accordion` |
| `AccordionPanelItem` | `AccordionItem` |
| `AccordionPanelTrigger` | `AccordionTrigger` |
| `AccordionPanelContent` | `AccordionContent` |

**Before:**

```tsx
import { AccordionPanel, AccordionPanelContent, AccordionPanelItem, AccordionPanelTrigger } from 'smarthr-ui'

const Example = () => (
  <AccordionPanel>
    <AccordionPanelItem name="item1">
      <AccordionPanelTrigger>タイトル</AccordionPanelTrigger>
      <AccordionPanelContent>コンテンツ</AccordionPanelContent>
    </AccordionPanelItem>
  </AccordionPanel>
)
```

**After:**

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from 'smarthr-ui'

const Example = () => (
  <Accordion>
    <AccordionItem name="item1">
      <AccordionTrigger>タイトル</AccordionTrigger>
      <AccordionContent>コンテンツ</AccordionContent>
    </AccordionItem>
  </Accordion>
)
```

**自動修正:** ✅ 可能（importと、同じファイル内で参照している箇所をまとめて置き換えます）

検出のみになる条件と、`smarthrUiAlias` を指定している場合の動作は、アイコンの場合と同じです。プロダクト内に `Accordion` などの同じ名前のコンポーネントが既にある場合は、名前が衝突するため検出のみになります。手動で修正してください。

#### プロダクト内に `Accordion` という名前の独自のコンポーネントがある場合

`smarthr-ui/best-practice-for-default-props` は、コンポーネントの名前だけで対象を判定します。v106 からは `Accordion` という名前のコンポーネントに、smarthr-uiの `Accordion` のデフォルト値（`iconPosition="left"`・`expandableMultiply={true}`）が適用されます。

独自の `Accordion` のデフォルト値がこれと異なる場合、デフォルト値と同じと判定された属性が、自動修正で削除されます。`defaultProps` オプションで、独自のコンポーネントのデフォルト値を指定してください。

```js
{
  "smarthr-ui/best-practice-for-default-props": ["error", {
    "defaultProps": {
      "Accordion": {
        "expandableMultiply": false  // 独自のコンポーネントのデフォルト値
      }
    }
  }]
}
```

**独自の `Accordion` と、smarthr-uiの `Accordion` の両方を使用している場合は、この設定をプロジェクト全体に適用しないでください。** 設定はsmarthr-uiの `Accordion` にも適用されるため、上の例では `<Accordion expandableMultiply={false}>` の属性が自動修正で削除され、複数の項目を同時に開けるようになります。次のどちらかで対応してください。

- 独自の `Accordion` を使用しているファイルだけに、設定を適用する

  ```js
  // eslint.config.mjs
  {
    files: ['src/features/faq/**/*.tsx'], // 独自の Accordion を使用しているファイル
    rules: {
      'smarthr-ui/best-practice-for-default-props': ['error', {
        defaultProps: { Accordion: { expandableMultiply: false } },
      }],
    },
  }
  ```

- 独自のコンポーネントの名前を、`Accordion` 以外に変更する

### 4. 非推奨の `Base`・`BaseColumn` を削除

`Base`・`BaseColumn` は、`Panel`・`Groupbox` の別名として残されていた非推奨のコンポーネントです。props・挙動・見た目に変更はなく、名前の置き換えだけで移行できます。

| 削除されたコンポーネント | 置き換え先 |
|---|---|
| `Base` | `Panel` |
| `BaseColumn` | `Groupbox` |

**Before:**

```tsx
import { Base, BaseColumn } from 'smarthr-ui'

const Example = () => (
  <Base padding={1.5}>
    <BaseColumn>コンテンツ</BaseColumn>
  </Base>
)
```

**After:**

```tsx
import { Panel, Groupbox } from 'smarthr-ui'

const Example = () => (
  <Panel padding={1.5}>
    <Groupbox>コンテンツ</Groupbox>
  </Panel>
)
```

**自動修正:** ✅ 可能（importと、同じファイル内で参照している箇所をまとめて置き換えます）

検出のみになる条件は、アイコンの場合と同じです。

### 5. escape hatch 用の className を変更

コンポーネントのリネーム・削除に伴い、以下の className が変更されました。`smarthr-ui-Base` は `Panel` が出力していた className で、同じ要素に `smarthr-ui-Panel` も出力されています。

| 変更前 | 変更後 |
|---|---|
| `smarthr-ui-Base` | `smarthr-ui-Panel` |
| `smarthr-ui-AccordionPanel` | `smarthr-ui-Accordion` |
| `smarthr-ui-AccordionPanel-item` | `smarthr-ui-Accordion-item` |
| `smarthr-ui-AccordionPanel-trigger` | `smarthr-ui-Accordion-trigger` |
| `smarthr-ui-AccordionPanel-content` | `smarthr-ui-Accordion-content` |

**自動修正:** ✅ 可能（JavaScript・TypeScriptのファイル内の、文字列とテンプレートリテラルに含まれる className を置き換えます）

import・export の読み込み先、`import()`・`require()` の引数（例: `import './smarthr-ui-Base.css'`）は、ファイルのパスのため置き換えません。

CSS・SCSSなど、ESLintの対象にならないファイルは検出されません。`smarthr-ui-AccordionPanel`・`smarthr-ui-Base` を検索して、手動で修正してください。

テンプレートリテラルの埋め込みや文字列の連結で、className を名前の途中から組み立てている場合（例: `` `smarthr-ui-Base${suffix}` ``）も、埋め込みの手前までを className として置き換えます。組み立てた結果が別の名前（`smarthr-ui-BaseColumn` のような独自の className など）になる場合は、自動修正の結果を確認してください。

### 6. `TextLink`・`HelpLink`・`UpwardLink` の `href` に指定した空文字列を、`href` 属性として出力

`href` に空文字列を指定した場合の扱いが変わりました。

| | 変更前 | 変更後 |
|---|---|---|
| `href=""`（`onClick` なし） | `href` 属性を出力しない（無効なリンクとして表示） | `href=""` を出力する（有効なリンク。クリックすると現在のURLへ遷移する） |
| `href=""`（`onClick` あり） | `href=""` を出力し、クリック時の遷移を止める | `href=""` を出力し、クリック時の遷移を止めない（`onClick` の実行後に現在のURLへ遷移する。実質、ページが再読み込みされる） |

`href` を指定しない場合（`undefined`）の扱いは変わりません。`onClick` が無ければ無効なリンクとして表示し、`onClick` があればクリック時の遷移を止めます。

変更前は、空文字列の `href` は「指定していない」場合と同じ扱いでした。そのため、空文字列の `href` を `undefined` に置き換えると、変更前と同じ動作になります。

```tsx
// Before
<TextLink href="">リンク</TextLink>
<TextLink href="" onClick={handleClick}>リンク</TextLink>

// After
<TextLink href={undefined}>リンク</TextLink>
<TextLink href={undefined} onClick={handleClick}>リンク</TextLink>
```

**自動修正:** ✅ 可能（`href=""`・`href={''}`・`` href={``} `` のように、空文字列を直接指定している場合に、`href={undefined}` に置き換えます）

`href` を取り除かずに `undefined` を指定するのは、次の理由からです。

- `href` を持たないリンクを指摘するlintルール（`smarthr/a11y-anchor-has-href-attribute`）は、`href` が無い場合は指摘しますが、`undefined` を指定した場合は指摘しません
- `href` より前にスプレッドがある場合（`<TextLink {...props} href="">`）、取り除くとスプレッドに含まれる `href` が有効になります

**検出されないケース:** 変数や式で指定している場合は、空文字列になるかを判定できないため、検出されません。空文字列になりうる場合は、`undefined` になるよう手動で修正してください。

```tsx
// Before: url が無い場合に、空文字列で無効なリンクにしている
<TextLink href={url || ''}>リンク</TextLink>

// After
<TextLink href={url || undefined}>リンク</TextLink>
```

`AnchorButton` は、以前から空文字列を `href` 属性として出力しているため、対象外です。

なお、クリック時に遷移しない処理のきっかけとして使っている場合（`href` が無く `onClick` だけを指定している場合）は、リンクではなく `Button` などのボタンを使うことを検討してください。

名前空間でimportしている場合（`<UI.TextLink href="">`）も、検出されません。

## 対象外の変更（このルールでは対応しません）

### `SingleCombobox`・`MultiCombobox` の検索用テキストボックスから `name` を削除

`name` を指定した場合に、検索用テキストボックスへ設定されていた `name="query_${name}"` が削除されました。検索文字列はフォームの送信対象ではなくなり、FormDataには選択値だけが含まれます。propsに変更はありません。

```html
<!-- Before -->
<input type="hidden" name="department" value="dept-a" />
<input role="combobox" name="query_department" value="部署A" />

<!-- After -->
<select name="department">…</select><!-- 次の項目を参照 -->
<input role="combobox" value="部署A" />
```

コンポーネントの使い方は変わらないため、このルールでは検出・自動修正しません。該当する場合は、手動で修正してください。

- `query_${name}` で検索用テキストボックスを参照しているテストコード（`input[name="query_department"]`、Capybaraの `fill_in 'query_department'` など）は、ラベル名で参照する形に書き換えてください
- `query_${name}` の値をフォームの送信データから受け取っている場合は、`onChangeInput` で検索文字列を取得する形に書き換えてください
- `autoComplete` を指定している場合、ブラウザは `name` も入力補完の手がかりにするため、補完される内容が変わる可能性があります

### `SingleCombobox`・`MultiCombobox` の選択値を持つ要素を、hidden inputからselectに変更

`name` を指定した場合に、選択値をフォームの値として表現する要素が、`<input type="hidden">` から、視覚的に隠した `<select>` に変わりました。フォームライブラリが `form.elements` から取得して、値の参照や `focus()` の呼び出しを行えるようにするためです。送信される内容（FormData）と、propsに変更はありません。

```html
<!-- Before: SingleCombobox -->
<input type="hidden" name="department" value="dept-a" />

<!-- After: SingleCombobox -->
<select name="department" tabindex="-1" aria-hidden="true">
  <option value="dept-a" selected>dept-a</option>
</select>

<!-- Before: MultiCombobox（選択済みアイテムごとに描画） -->
<input type="hidden" name="departments[]" value="dept-a" />
<input type="hidden" name="departments[]" value="dept-b" />

<!-- After: MultiCombobox（1つのselectにまとめて描画） -->
<select name="departments[]" multiple tabindex="-1" aria-hidden="true">
  <option value="dept-a" selected>dept-a</option>
  <option value="dept-b" selected>dept-b</option>
</select>
```

- `<option>` は、選択済みのアイテムのものだけが描画されます。未選択の場合は、空文字の `<option>` が1つ描画されます（今までと同じく、空文字の値が送信されます）
- selectは、Tabキーでの移動と支援技術の対象から外しています。`focus()` を呼び出すと、検索用テキストボックスにフォーカスが移ります

コンポーネントの使い方は変わらないため、このルールでは検出・自動修正しません。該当する場合は、手動で修正してください。

- hidden inputを参照しているテストコード（`input[type="hidden"][name="department"]`、Capybaraの `find('input[name="department"]', visible: false)` など）は、`select[name="department"]` を参照する形に書き換えてください
- `form.elements` などからDOMを直接参照して値を読み取っている場合、`MultiCombobox` は、同じ `name` を持つ複数のinputではなく、1つの `select`（`multiple`）になります。選択値は `selectedOptions`、もしくはFormDataから取得してください

## 自動修正が一度で完了しない場合

このバージョンの自動修正は、importと参照箇所をまとめて置き換えるため、同じファイルに対象が多い場合は、1回の `eslint --fix` ですべてを修正しきれないことがあります。エラーが残った場合は、`eslint --fix` をもう一度実行してください。

## 検出できないケース

以下は検出されません。該当する場合は、手動で修正してください。

- `import * as UI from 'smarthr-ui'` のように名前空間としてimportし、`<UI.FaPenIcon />` のように使用している場合
- CSS・SCSSなどのファイル内の className
- `TextLink`・`HelpLink`・`UpwardLink` の `href` に、変数や式で空文字列を指定している場合（例: `href={url || ''}`）。`TextLink` を内部で使っている独自のコンポーネントに、空文字列の `href` を渡している場合も検出されません
- 文字列の中で、エスケープした改行・タブ（`\n`・`\t` など）の直後に書かれている className（例: `'.a {}\n.smarthr-ui-Base {}'`）。`smarthr-ui-AccordionPanel`・`smarthr-ui-Base` を検索して確認してください
- smarthr-uiを独自のパスからre-exportしていて、`smarthrUiAlias` オプションを指定していない場合（[smarthr-ui の alias を使用している場合](../../README.md#smarthr-ui-の-alias-を使用している場合)を参照）

## 参考

- [smarthr-ui v106.0.0 リリースノート](https://github.com/kufu/smarthr-ui/releases/tag/smarthr-ui-v106.0.0)
