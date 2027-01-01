# v105-to-v106 実装リファレンス

このドキュメントは v105-to-v106 移行ルールの実装に関する開発者向けの参考資料です。

exportされている名前（コンポーネント・フックなど）を、別の既存のexportへ置き換えるパターンです。属性リネームの実装パターンは [v102-to-v103/REFERENCE.md](../v102-to-v103/REFERENCE.md) を参照してください。

## 実装パターン

### importと参照箇所を1つのfixで置き換える

importと参照箇所を別々のfixにすると、片方だけが適用されてコードが壊れる可能性があります。`ImportDeclaration` とJSXの要素名を集めておき、`Program:exit` でimport 1件につき1つのfixとしてまとめて報告します。

### 名前ではなくスコープで判定する

JSXの要素名だけで判定すると、smarthr-ui以外からimportした同名のコンポーネントまで書き換えてしまいます。`sourceCode.getDeclaredVariables()` で取得した変数の `references` と、スコープを遡って同じ変数に解決されるJSXの要素名だけを置き換えます。

JSXの要素名が `references` に含まれるかはESLintのバージョンやパーサーによって異なるため、両方を集めて重複を取り除きます。

### 置き換え先が既にimportされている場合

置き換え先は既存のexportのため、既にimportされていることがあります。この場合は元のimportを取り除きます。複数の名前が同じ置き換え先を持つ場合（`FaPenIcon` と `FaPenToSquareIcon`）は、同時に修正すると同じ名前のimportが重複して構文エラーになるため、1回の実行で修正するのは1件だけにします。残りは、2回目以降の実行で「既にimportされている場合」として処理されます。

### 公開している名前は変えない

`export { FaPenIcon }` や `{ FaPenIcon }`（プロパティの省略記法）は、そのまま置き換えると利用側から見える名前が変わります。元の名前を保つ形（`FaPencilIcon as FaPenIcon`、`FaPenIcon: FaPencilIcon`）に書き換えます。

ただし、`smarthrUiAlias` に一致するファイル（aliasファイル）では、公開している名前も置き換えます（別名でimportしたものを元の名前で公開している場合を含みます）。`smarthrUiAlias` を指定するとaliasからのimportも置き換えるため、aliasファイルが古い名前のまま公開していると、利用側のimportが解決できなくなるためです。置き換え先を既に公開している場合は、exportが重複しないよう、元のexportを取り除きます。ただし、同じ名前で公開されているものがsmarthr-uiの置き換え先とは限らないため（独自のコンポーネントなど）、smarthr-uiの同じ名前の値を公開していると確認できた場合だけ取り除き、それ以外は検出のみにします。

### コンポーネントのリネームも同じ仕組みで扱う

`AccordionPanel` 系のリネームと、別名だった `Base`・`BaseColumn` の削除は、置き換える名前の対応表（`COMPONENT_RENAMES`）を追加し、アイコンと同じ処理で置き換えています。メッセージだけを分けています。

### escape hatch用classNameの置き換え

`Literal` と `TemplateElement` の文字列に含まれる className を、対応表（`CLASS_NAME_RENAMES`）に従って置き換えます。同じ文字列に複数の対象が含まれる場合は、fixの範囲が重ならないよう、1つのfixでまとめて置き換えます。`smarthr-ui-AccordionPanel-item` のような派生は対象にし、`smarthr-ui-AccordionPanelFoo` のような別の名前は対象にしないよう、直後が英数字でないことを条件にしています。`custom-smarthr-ui-AccordionPanel` のような独自のclassNameも対象にしないよう、直前が英数字・`-`・`_` でないことも条件にしています。

### JSXの属性の値を置き換える（`href` の空文字列）

`TextLink`・`HelpLink`・`UpwardLink` の `href` に指定した空文字列は、変更前は「指定していない」場合と同じ扱いだったため、`undefined` に置き換えれば変更前と同じ動作になります。

- 対象のコンポーネントかどうかは、名前ではなく、smarthr-uiからのimportが宣言した変数を参照しているかで判定します（別名でのimport、同名の別の変数に対応するため）
- 空文字列かどうかは、リテラル（`""`・`{''}`・空のテンプレートリテラル）の場合だけ判定します。変数や式は、誤検出を避けるため対象にしません
- 属性は取り除かず、値だけを `{undefined}` に置き換えます。取り除く方式には、次の問題があります
  - `href` より前にスプレッドがある場合、スプレッドに含まれる `href` が有効になる。`href` が重複している場合も、手前の `href` が有効になる
  - `href` を持たないリンクを指摘するlintルール（`a11y-anchor-has-href-attribute`）に該当する（`undefined` の指定は許容される）
  - 範囲を削除すると、手前のコメントや、属性の間の区切り（空白なしで次の属性が続く場合）まで取り除いてしまう

- `href` の空文字列のリテラル → 自動修正（`href={undefined}` に置き換え）。変数や式 → 検出しない
