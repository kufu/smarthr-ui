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

### 1回の実行で修正される件数

importから参照箇所までを1つのfixにしているため、範囲が重なるfixは1回の実行で1件ずつ適用されます。ESLintは修正が無くなるまで繰り返し実行しますが、回数に上限（10回）があるため、同じファイルに対象が多いと1回の `eslint --fix` で修正しきれません。その場合は再実行で残りが修正されます。

## 自動修正の判断基準

- 代替があり、名前が衝突しない → 自動修正
- 置き換え先と同じ名前の別の変数がある → 検出のみ
- `export { X } from 'smarthr-ui'` → 検出のみ（公開している名前を変えるべきか判断できない）。aliasファイルでは自動修正
- 代替が無い（`FaFloppyDiskIcon`） → 検出のみ
- 文字列内のclassName → 自動修正
