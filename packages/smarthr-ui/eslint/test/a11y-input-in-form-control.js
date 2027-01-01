const rule = require('../rules/a11y-input-in-form-control')
const RuleTester = require('eslint').RuleTester

const ruleTester = new RuleTester({
  languageOptions: {
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
})
const noLabeledInput = (name) => `${name} を、smarthr-ui/FormControl もしくはそれを拡張したコンポーネントが囲むようマークアップを変更してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - FormControlで入力要素を囲むことでラベルと入力要素が適切に紐づき、操作性が高まります
   - 画面上に表示するラベルが存在しない場合でも、必ずその入力要素は何であるか、どんな値を入力すればいいのか？を伝えるため、ラベルの設定は必須です。
     - この場合、FormControlのlabel属性に \`{ text: 'ラベル', unrecommendedHide: true }\` を指定して、ラベルを非表示にしてください(https://smarthr.design/products/components/form-control/)
 - ${name}が入力要素とラベル・タイトル・説明など含む概念を表示するコンポーネントの場合、コンポーネント名を/(FormControl|(F|^f)ieldset)$/とマッチするように修正してください
 - ${name}が入力要素自体を表現するコンポーネントの一部である場合、ルートとなるコンポーネントの名称を/(RadioButton(Panel)?(s)?|Check(B|b)ox(es|s)?|(Search)?(I|^i)nput(File)?|(T|^t)extarea|(S|^s)elect|Combo(B|b)ox|Picker|RichTextEditor)$/とマッチするように修正してください`
const noLabeledSelect = (name) => `${name} を、smarthr-ui/FormControl もしくはそれを拡張したコンポーネントが囲むようマークアップを変更してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - FormControlで入力要素を囲むことでラベルと入力要素が適切に紐づき、操作性が高まります
   - 画面上に表示するラベルが存在しない場合でも、必ずその入力要素は何であるか、どんな値を入力すればいいのか？を伝えるため、ラベルの設定は必須です。
     - この場合、FormControlのlabel属性に \`{ text: 'ラベル', unrecommendedHide: true }\` を指定して、ラベルを非表示にしてください(https://smarthr.design/products/components/form-control/)
 - ${name}が入力要素とラベル・タイトル・説明など含む概念を表示するコンポーネントの場合、コンポーネント名を/(FormControl|(F|^f)ieldset)$/とマッチするように修正してください
 - ${name}が入力要素自体を表現するコンポーネントの一部である場合、ルートとなるコンポーネントの名称を/(RadioButton(Panel)?(s)?|Check(B|b)ox(es|s)?|(Search)?(I|^i)nput(File)?|(T|^t)extarea|(S|^s)elect|Combo(B|b)ox|Picker|RichTextEditor)$/とマッチするように修正してください`
const invalidPureCheckboxInFormControl = (name) => `HogeFormControl が ${name} を含んでいます。smarthr-ui/FormControl を smarthr-ui/Fieldset に変更し、正しくグルーピングされるように修正してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - ${name}はsmarthr-ui/Checkboxに変更してください。smarthr-ui/Checkboxはlabel要素を内包しています`
const invalidCheckboxInFormControl = (name) => `HogeFormControl が ${name} を含んでいます。smarthr-ui/FormControl を smarthr-ui/Fieldset に変更し、正しくグルーピングされるように修正してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control`
const invalidPureRadioInFormControl = (name) => `HogeFormControl が ${name} を含んでいます。smarthr-ui/FormControl を smarthr-ui/Fieldset に変更し、正しくグルーピングされるように修正してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - Fieldsetで同じname属性のラジオボタン全てを囲むことで正しくグループ化され、適切なタイトル・説明を追加出来ます
 - ${name}はsmarthr-ui/RadioButton、smarthr-ui/RadioButtonPanelに変更してください。smarthr-ui/RadioButton、smarthr-ui/RadioButtonPanelはlabel要素を内包しています`
const invalidRadioInFormControl = (name) => `HogeFormControl が ${name} を含んでいます。smarthr-ui/FormControl を smarthr-ui/Fieldset に変更し、正しくグルーピングされるように修正してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - Fieldsetで同じname属性のラジオボタン全てを囲むことで正しくグループ化され、適切なタイトル・説明を追加出来ます`
const invalidMultiInputsInFormControl = () => `HogeFormControl が複数の入力要素を含んでいます。ラベルと入力要素の紐づけが正しく行われない可能性があるため、以下の方法のいずれかで修正してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - 方法1: 郵便番号や電話番号など、本来一つの概念の入力要素を分割して複数の入力要素にしている場合、一つの入力要素にまとめることを検討してください
   - コピーアンドペーストがしやすくなる、ブラウザの自動補完などがより適切に反映されるなど多大なメリットがあります
 - 方法2: HogeFormControlをsmarthr-ui/Fieldset、もしくはそれを拡張したコンポーネントに変更した上で、入力要素を一つずつsmarthr-ui/FormControlで囲むようにマークアップを変更してください
   - 画面上に表示するラベルが存在しない場合でも、必ずその入力要素は何であるか、どんな値を入力すればいいのか？を伝えるため、ラベルの設定は必須です。
     - この場合、FormControlのlabel属性に \`{ text: 'ラベル', unrecommendedHide: true }\` を指定して、ラベルを非表示にしてください(https://smarthr.design/products/components/form-control/)
 - 方法3: HogeFormControl が smarthr-ui/FormControl、もしくはそれを拡張しているコンポーネントではない場合、名称を /(FormControl|(F|^f)ieldset)$/ にマッチしないものに変更してください`
const noLabeledInputInFieldset = (name) => `HogeFieldset が ラベルを持たない入力要素(${name})を含んでいます。入力要素が何であるかを正しく伝えるため、以下の方法のいずれかで修正してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - 方法1: HogeFieldset を smarthr-ui/FormControl、もしくはそれを拡張したコンポーネントに変更してください
   - 画面上に表示するラベルが存在しない場合でも、必ずその入力要素は何であるか、どんな値を入力すればいいのか？を伝えるため、ラベルの設定は必須です。
     - この場合、FormControlのlabel属性に \`{ text: 'ラベル', unrecommendedHide: true }\` を指定して、ラベルを非表示にしてください(https://smarthr.design/products/components/form-control/)
 - 方法2: ${name} がlabel要素を含むコンポーネントである場合、名称を/(FormControl)$/にマッチするものに変更してください
   - smarthr-ui/FormControl はlabel要素を内包しています
 - 方法3: ${name} がRadioButton、もしくはCheckboxを表すコンポーネントの場合、名称を/(RadioButton(Panel)?(s)?|Check(B|b)ox(es|s)?)$/にマッチするものに変更してください
   - smarthr-ui/RadioButton、smarthr-ui/RadioButtonPanel、smarthr-ui/Checkbox はlabel要素を内包しています
 - 方法4: HogeFieldset が smarthr-ui/Fieldset、もしくはそれを拡張しているコンポーネントではない場合、名称を /Fieldset$/ にマッチしないものに変更してください`
const noLabeledInputInFieldsetWithSelect = (name) => `HogeFieldset が ラベルを持たない入力要素(${name})を含んでいます。入力要素が何であるかを正しく伝えるため、以下の方法のいずれかで修正してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - 方法1: HogeFieldset を smarthr-ui/FormControl、もしくはそれを拡張したコンポーネントに変更してください
   - 画面上に表示するラベルが存在しない場合でも、必ずその入力要素は何であるか、どんな値を入力すればいいのか？を伝えるため、ラベルの設定は必須です。
     - この場合、FormControlのlabel属性に \`{ text: 'ラベル', unrecommendedHide: true }\` を指定して、ラベルを非表示にしてください(https://smarthr.design/products/components/form-control/)
 - 方法2: ${name} がlabel要素を含むコンポーネントである場合、名称を/(FormControl)$/にマッチするものに変更してください
   - smarthr-ui/FormControl はlabel要素を内包しています
 - 方法3: ${name} がRadioButton、もしくはCheckboxを表すコンポーネントの場合、名称を/(RadioButton(Panel)?(s)?|Check(B|b)ox(es|s)?)$/にマッチするものに変更してください
   - smarthr-ui/RadioButton、smarthr-ui/RadioButtonPanel、smarthr-ui/Checkbox はlabel要素を内包しています
 - 方法4: HogeFieldset が smarthr-ui/Fieldset、もしくはそれを拡張しているコンポーネントではない場合、名称を /Fieldset$/ にマッチしないものに変更してください`
const useFormControlInsteadOfSection = (name, section) => `${name}は${section}より先に、smarthr-ui/FormControlが入力要素を囲むようマークアップを以下のいずれかの方法で変更してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - 方法1: ${section} をFormControl、もしくはそれを拡張したコンポーネントに変更してください
   - ${section} 内のHeading要素はFormControlのtitle属性に変更してください
 - 方法2: ${section} と ${name} の間に FormControl が存在するようにマークアップを変更してください
   - 画面上に表示するラベルが存在しない場合でも、必ずその入力要素は何であるか、どんな値を入力すればいいのか？を伝えるため、ラベルの設定は必須です。
     - この場合、FormControlのlabel属性に \`{ text: 'ラベル', unrecommendedHide: true }\` を指定して、ラベルを非表示にしてください(https://smarthr.design/products/components/form-control/)`
const useFormControlInsteadOfSectionInRadio = (name, section) => `${name}は${section}より先に、smarthr-ui/Fieldsetが入力要素を囲むようマークアップを以下のいずれかの方法で変更してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - 方法1: ${section} をFieldset、もしくはそれを拡張したコンポーネントに変更してください
   - ${section} 内のHeading要素はFieldsetのtitle属性に変更してください
 - 方法2: ${section} と ${name} の間に Fieldset が存在するようにマークアップを変更してください
   - 画面上に表示するラベルが存在しない場合でも、必ずその入力要素は何であるか、どんな値を入力すればいいのか？を伝えるため、ラベルの設定は必須です。
     - この場合、Fieldsetのlegend属性に \`{ text: 'ラベル', unrecommendedHide: true }\` を指定して、ラベルを非表示にしてください(https://smarthr.design/products/components/form-control/)`
const invalidFieldsetHasRoleGroup = (fieldset, base) => `${fieldset}に 'role="group" が設定されています。${base} をつかってマークアップする場合、'role="group"' は不要です
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - ${fieldset} が ${base}、もしくはそれを拡張しているコンポーネントではない場合、名称を /(FormControl|(F|^f)ieldset)$/ にマッチしないものに変更してください`
const invalidChildreninFormControl = (children) => `FormControl が、${children} を子要素として持っており、マークアップとして正しくない状態になっています。以下のいずれかの方法で修正を試みてください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - 方法1: 親要素であるFormControlをsmarthr-ui/FormControl、もしくはそれを拡張していないコンポーネントでマークアップしてください
   - FormControlではなく、smarthr-ui/Fieldset、もしくはsmarthr-ui/Section + smarthr-ui/Heading などでのマークアップを検討してください
 - 方法2: 親要素であるFormControlがsmarthr-ui/FormControlを拡張したコンポーネントではない場合、コンポーネント名を/(FormControl)$/と一致しない名称に変更してください`
const requireMultiInputInFormControlWithRoleGroup = () => `HogeFormControl内に入力要素が2個以上存在しないため、'role=\"group\"'を削除してください。'role=\"group\"'は複数の入力要素を一つのグループとして扱うための属性です。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - HogeFormControl内に2つ以上の入力要素が存在する場合、入力要素を含むコンポーネント名全てを/(RadioButton(Panel)?(s)?|Check(B|b)ox(es|s)?|(Search)?(I|^i)nput(File)?|(T|^t)extarea|(S|^s)elect|Combo(B|b)ox|Picker|RichTextEditor)$/、もしくは/(FormControl|(F|^f)ieldset)$/にマッチする名称に変更してください`
const DETAIL = ' - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control'
const prohibitLabel = (target) => `${target}を直接利用せず、smarthr-ui/FormControlなど、label要素を内包するコンポーネントを利用してください。
${DETAIL}
 - 入力要素のラベルは、入力要素を smarthr-ui/FormControl で囲み、label属性に指定してください
   - FormControlはラベル・ヘルプメッセージ・エラーメッセージを、入力要素と適切に紐づけます
   - 画面上に表示するラベルが存在しない場合は、label属性に \`{ text: 'ラベル', unrecommendedHide: true }\` を指定して、ラベルを非表示にしてください
   - ラベルを入力要素の左に1行で表示する場合は、label属性に \`{ text: 'ラベル', position: 'left' }\` を指定してください
   - smarthr-ui以外の入力要素など、FormControlのラベルが自動で紐づかない場合は、label属性に \`{ text: 'ラベル', htmlFor: 'id' }\` を指定し、入力要素のid属性に同じ文字列を指定してください
 - チェックボックス、ラジオボタンのラベルは、smarthr-ui/Checkbox、smarthr-ui/RadioButton のchildrenに指定してください
   - 枠線で囲んだ領域全体をクリックできるようにする場合は、smarthr-ui/CheckboxPanel、smarthr-ui/RadioButtonPanel を利用してください
   - テーブルの別のセルをクリックして選択できるようにする場合は、smarthr-ui/Td の checkableFor属性に、入力要素のid属性と同じ文字列を指定してください
 - label要素の中には、ボタンなどのクリックできる要素を設置できません。ラベルの横に設置する場合は、FormControlの subActionArea属性を利用してください
 - 上記の方法で対応できない場合は、smarthr-uiの開発チームに相談してください`
const unboundNativeInput = (formControl, name) => `${formControl} のラベルは、${name}要素と自動では紐づきません。以下の方法のいずれかで修正してください。
${DETAIL}
 - 方法1: ${name}要素を、smarthr-ui/Input、smarthr-ui/Select、smarthr-ui/Textarea など、smarthr-uiの入力要素に変更してください
   - smarthr-ui/FormControl は、smarthr-uiの入力要素とラベル・ヘルプメッセージ・エラーメッセージを自動で紐づけます
 - 方法2: ${formControl} のlabel属性に \`{ text: 'ラベル', htmlFor: 'id' }\` を指定し、${name}要素のid属性に同じ文字列を指定してください。この文字列はhtml内で一意である必要があります
   - この場合、ヘルプメッセージ・エラーメッセージは自動では紐づきません。必要に応じて ${name}要素のaria-describedby属性などを指定してください`

const sideLabelWithMessages = (formControl, attributes) => `${formControl} のlabel属性に \`position: 'left'\` を指定した場合、${attributes}属性は利用できません。
${DETAIL}
 - ラベルを入力要素の左に表示するレイアウトは、ラベルと入力要素だけを並べる用途を想定しており、ヘルプメッセージ・エラーメッセージなどの表示位置は調整されません
 - 方法1: label属性の \`position: 'left'\` を削除し、ラベルを入力要素の上に表示してください
 - 方法2: ラベルを入力要素の左に表示したまま、ヘルプメッセージ・エラーメッセージなどを表示する必要がある場合は、smarthr-uiの開発チームに相談してください`

const prohibitFieldset = (target) => `${target}を直接利用せず、smarthr-ui/Fieldsetを利用してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - 複数の入力要素をグループ化する場合は、smarthr-ui/Fieldset で囲み、グループの名前をlegend属性に指定してください
   - Fieldsetはfieldset要素とlegend要素を内包し、ヘルプメッセージ・エラーメッセージも適切に紐づけます
   - 画面上に表示するタイトルが存在しない場合は、legend属性に \`{ text: 'タイトル', unrecommendedHide: true }\` を指定して、タイトルを非表示にしてください
 - 複数の入力要素をまとめて無効化する目的の場合も、Fieldsetのdisabled属性を利用し、何のグループであるかを伝えるため、legend属性を指定してください
 - フォームを構成しない、項目名と値を並べるだけの表示などの場合は、smarthr-ui/DefinitionList など、内容に適したコンポーネントを利用してください
 - 上記の方法で対応できない場合は、smarthr-uiの開発チームに相談してください`

const prohibitLegend = (target) => `${target}を直接利用せず、smarthr-ui/Fieldsetを利用してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - 入力要素のグループの名前は、smarthr-ui/Fieldset のlegend属性に指定してください
   - Fieldsetはfieldset要素とlegend要素を内包し、legend要素を適切な位置に出力します
   - 画面上に表示するタイトルが存在しない場合は、legend属性に \`{ text: 'タイトル', unrecommendedHide: true }\` を指定して、タイトルを非表示にしてください
 - タイトルの横に表示する要素は、legend要素の中に設置せず、Fieldsetの statusLabels属性（必須などの状態）、subActionArea属性（ボタン・リンクなど）、legend属性の \`{ text: 'タイトル', icon: <XxxIcon /> }\`（アイコン）を利用してください
 - 上記の方法で対応できない場合は、smarthr-uiの開発チームに相談してください`

ruleTester.run('a11y-input-in-form-control', rule, {
  valid: [
    // ラベルを入力要素の左に表示する場合、ラベルと入力要素だけであればOK
    { code: `<HogeFormControl label={{ text: 'any', position: 'left' }}><HogeSelect /></HogeFormControl>` },
    { code: `<HogeFormControl label={{ text: 'any', position: 'left' }} statusLabels={any} subActionArea={any}><HogeSelect /></HogeFormControl>` },
    // ラベルを入力要素の上に表示する場合は、ヘルプメッセージ・エラーメッセージなどを指定できる
    { code: `<HogeFormControl label={{ text: 'any', position: 'top' }} helpMessage="any" errorMessages={any}><HogeInput /></HogeFormControl>` },
    { code: `<HogeFormControl label="any" helpMessage="any"><HogeInput /></HogeFormControl>` },
    // positionの値を判定できない場合は対象外
    { code: `<HogeFormControl label={{ text: 'any', position }} helpMessage="any"><HogeInput /></HogeFormControl>` },
    { code: `<HogeFormControl label={label} helpMessage="any"><HogeInput /></HogeFormControl>` },
    { code: '<input type="hidden" />' },
    // 値のない属性でも、例外にならない
    { code: '<HogeFormControl><Input type /></HogeFormControl>' },
    { code: '<HogeFormControl role><Input /></HogeFormControl>' },
    { code: '<HogeFormGroup />' },
    // as、forwardedAs属性でfieldset以外を指定している場合、値を判定できない場合は対象外
    { code: '<Stack as="div" />' },
    // styled-componentsでfieldset、legend以外の要素を指定している場合、値を判定できない場合は対象外
    { code: 'const Hoge = styled.div``' },
    { code: 'const Hoge = styled(Stack)``' },
    { code: 'const Hoge = styled(tag)``' },
    { code: 'const Hoge = styled[tag]``' },
    { code: 'const Hoge = other.fieldset' },
    { code: 'const Hoge = other.label' },
    { code: '<Stack as={as} />' },
    { code: '<StyledBase forwardedAs={as} />' },
    { code: '<HogeFormControl><DraggableArea><FugaFormControl><Input /></FugaFormControl></DraggableArea></HogeFormControl>' },
    { code: '<HogeFormControl><ActionDialog><FugaFormControl><Input /></FugaFormControl></ActionDialog></HogeFormControl>' },
    { code: '<HogeFormControl />' },
    { code: '<HogeFieldset />' },
    { code: '<HogeFormControl><Input /></HogeFormControl>' },
    { code: '<HogeFormControl><Input title="any" /></HogeFormControl>' },
    // FormControlのlabel属性でhtmlForを明示している場合は、素の入力要素でも紐づけられる
    { code: `<HogeFormControl label={{ text: 'any', htmlFor: 'any' }}><input id="any" /></HogeFormControl>` },
    { code: `<HogeFormControl label={{ text: 'any', 'htmlFor': id }}><textarea id={id} /></HogeFormControl>` },
    // label属性の内容を判定できない場合は、明示しているものとして扱う
    { code: '<HogeFormControl label={label}><input /></HogeFormControl>' },
    { code: `<HogeFormControl label={{ ...label, text: 'any' }}><select /></HogeFormControl>` },
    // aria-label、aria-labelledbyでラベルを設定している場合
    { code: '<HogeFormControl label="any"><input aria-label="any" /></HogeFormControl>' },
    { code: '<HogeFormControl label="any"><input aria-labelledby="any" /></HogeFormControl>' },
    // label、legendを名前に含むだけのコンポーネントや、asでそれ以外の要素を指定している場合
    { code: '<Label>any</Label>' },
    { code: '<StatusLabel>any</StatusLabel>' },
    { code: '<Text as="p">any</Text>' },
    { code: '<Text as={label}>any</Text>' },
    { code: '<HogeFormControl><HogeSelect /></HogeFormControl>' },
    { code: '<HogeFormControl><HogeComboBox title="any" /></HogeFormControl>' },
    { code: '<HogeFieldset><Input type="checkbox" /><Input type="checkbox" /></HogeFieldset>' },
    { code: '<HogeFieldset><HogeCheckBox /><HogeCheckBox /></HogeFieldset>' },
    { code: '<HogeFieldset><input type="radio" /></HogeFieldset>' },
    { code: '<HogeFieldset><RadioButton /></HogeFieldset>' },
    { code: '<HogeFieldset><HogeRadioButtonPanel /></HogeFieldset>' },
    { code: '<FugaSection><HogeFormControl><HogeInput /></HogeFormControl></FugaSection>' },
    { code: '<Stack as="section"><HogeFormControl><HogeInput /></HogeFormControl></Stack>' },
    { code: `const AnyComboBox = () => <input />` },
    { code: `export const AnyComboBox = () => <input />` },
    { code: `function AnySingleCombobox() { return <SingleCombobox /> }` },
    { code: `export function AnySingleCombobox() { return <SingleCombobox /> }` },
    { code: `const DatetimeLocalPicker = () => <input type="datetime-local" />` },
    { code: `export const MonthPicker = () => <input type="month" />` },
    { code: `function AnyPicker() { return <input /> }` },
    // RichTextEditorも入力要素として扱う
    { code: '<FormControl><RichTextEditor /></FormControl>' },
    { code: '<RichTextEditor aria-label="hoge" />' },
    { code: '<RichTextEditor aria-labelledby="hoge" />' },
    { code: `const HogeRichTextEditor = () => <input />` },
    { code: `<Fieldset><HogeFieldset /><HogeFormControl /></Fieldset>` },
    { code: '<Fieldset><HogeRadioButtons /></Fieldset>' },
    { code: '<Fieldset><HogeRadioButtonPanels /></Fieldset>' },
    { code: '<Fieldset><HogeCheckBoxes /></Fieldset>' },
    { code: '<HogeFormControl>{ dateInput ? <DateInput /> : <Input /> }</HogeFormControl>'},
    // 同じ条件式の排他的な分岐にある入力要素は、同時に描画されないため複数の入力要素として扱わない
    { code: '<FormControl>{ a ? <Input /> : b ? <DateInput /> : <Textarea /> }</FormControl>'},
    { code: '<FormControl>{ a ? <Input /> : null }</FormControl>'},
    { code: '<FormControl>{ a ? <div><Input /></div> : <Stack>{ b ? <DateInput /> : <Textarea /> }</Stack> }</FormControl>'},
    { code: '<Input aria-label="hoge" />' },
    { code: '<Select aria-labelledby="hoge" />' },
  ],
  invalid: [
    { code: '<fieldset><legend>any</legend></fieldset>', errors: [ { message: prohibitFieldset('fieldset要素') }, { message: prohibitLegend('legend要素') } ] },
    { code: '<HogeFieldset><legend>any</legend></HogeFieldset>', errors: [ { message: prohibitLegend('legend要素') } ] },
    { code: '<div><legend>any</legend></div>', errors: [ { message: prohibitLegend('legend要素') } ] },
    { code: '<Text as="legend">any</Text>', errors: [ { message: prohibitLegend('legend要素(<Text as="legend">)') } ] },
    { code: '<StyledText forwardedAs="legend">any</StyledText>', errors: [ { message: prohibitLegend('legend要素(<StyledText forwardedAs="legend">)') } ] },
    { code: 'const Hoge = styled.fieldset``', errors: [ { message: prohibitFieldset('fieldset要素(styled.fieldset)') } ] },
    { code: 'const Hoge = styled.fieldset.attrs({ disabled: true })``', errors: [ { message: prohibitFieldset('fieldset要素(styled.fieldset)') } ] },
    { code: 'const Hoge = styled.legend``', errors: [ { message: prohibitLegend('legend要素(styled.legend)') } ] },
    { code: `const Hoge = styled('fieldset')\`\``, errors: [ { message: prohibitFieldset(`fieldset要素(styled('fieldset'))`) } ] },
    { code: `const Hoge = styled('legend')\`\``, errors: [ { message: prohibitLegend(`legend要素(styled('legend'))`) } ] },
    { code: '<fieldset disabled><HogeFormControl /></fieldset>', errors: [ { message: prohibitFieldset('fieldset要素') } ] },
    { code: '<fieldset aria-label="any"><HogeCheckbox /></fieldset>', errors: [ { message: prohibitFieldset('fieldset要素') } ] },
    { code: '<Stack as="fieldset" />', errors: [ { message: prohibitFieldset('fieldset要素(<Stack as="fieldset">)') } ] },
    { code: '<StyledBase forwardedAs="fieldset" disabled />', errors: [ { message: prohibitFieldset('fieldset要素(<StyledBase forwardedAs="fieldset">)') } ] },
    {
      code: `<HogeFormControl label={{ text: 'any', position: 'left' }} helpMessage="any"><HogeSelect /></HogeFormControl>`,
      errors: [ { message: sideLabelWithMessages('HogeFormControl', 'helpMessage') } ],
    },
    {
      code: `<FormControl label={{ text: 'any', 'position': 'left' }} exampleMessage="any" errorMessages={any} supplementaryMessage="any"><HogeInput /></FormControl>`,
      errors: [ { message: sideLabelWithMessages('FormControl', 'exampleMessage、errorMessages、supplementaryMessage') } ],
    },
    // label要素の直接利用
    { code: 'const Hoge = styled.label``', errors: [ { message: prohibitLabel('label要素(styled.label)') } ] },
    { code: 'const Hoge = styled.label.attrs({ htmlFor: id })``', errors: [ { message: prohibitLabel('label要素(styled.label)') } ] },
    { code: `const Hoge = styled('label')\`\``, errors: [ { message: prohibitLabel(`label要素(styled('label'))`) } ] },
    { code: '<label>any</label>', errors: [ { message: prohibitLabel('label要素') } ] },
    { code: '<label htmlFor="any">any</label>', errors: [ { message: prohibitLabel('label要素') } ] },
    { code: '<Text as="label">any</Text>', errors: [ { message: prohibitLabel('label要素(<Text as="label">)') } ] },
    { code: '<Cluster forwardedAs="label">any</Cluster>', errors: [ { message: prohibitLabel('label要素(<Cluster forwardedAs="label">)') } ] },
    { code: '<VisuallyHiddenText as="legend">any</VisuallyHiddenText>', errors: [ { message: prohibitLegend('legend要素(<VisuallyHiddenText as="legend">)') } ] },
    // label要素とhtmlFor・idで紐づけていても、label要素と入力要素の両方をエラーにする
    {
      code: '<div><label htmlFor="any">any</label><HogeInput id="any" /></div>',
      errors: [ { message: prohibitLabel('label要素') }, { message: noLabeledInput('HogeInput') } ],
    },
    {
      code: '<label><input type="checkbox" />any</label>',
      errors: [ { message: prohibitLabel('label要素') } ],
    },
    // id属性だけでは、ラベルが設定されているとは判断しない
    { code: '<HogeFieldset><HogeCheckBox /><HogeInput id="any" /></HogeFieldset>', errors: [ { message: noLabeledInputInFieldset('HogeInput') } ] },
    { code: '<FugaSection><HogeInput id="any" /></FugaSection>', errors: [ { message: useFormControlInsteadOfSection('HogeInput', 'FugaSection') } ] },
    { code: '<HogeTextarea id="any" />', errors: [ { message: noLabeledInput('HogeTextarea') } ] },
    // FormControlのラベルは、素の入力要素と自動では紐づかない
    { code: '<HogeFormControl><input /></HogeFormControl>', errors: [ { message: unboundNativeInput('HogeFormControl', 'input') } ] },
    { code: '<HogeFormControl><input title="any" /></HogeFormControl>', errors: [ { message: unboundNativeInput('HogeFormControl', 'input') } ] },
    { code: '<FormControl label="any"><textarea /></FormControl>', errors: [ { message: unboundNativeInput('FormControl', 'textarea') } ] },
    { code: `<FormControl label={{ text: 'any', unrecommendedHide: true }}><select id="any" /></FormControl>`, errors: [ { message: unboundNativeInput('FormControl', 'select') } ] },
    { code: `<input />`, errors: [ { message: noLabeledInput('input') } ] },
    { code: '<HogeFormGroup><input /></HogeFormGroup>', errors: [ { message: noLabeledInput('input') } ] },
    { code: `<HogeInput />`, errors: [ { message: noLabeledInput('HogeInput') } ] },
    { code: '<textarea />', errors: [ { message: noLabeledInput('textarea') } ] },
    { code: '<HogeTextarea />', errors: [ { message: noLabeledInput('HogeTextarea') } ] },
    { code: '<select />', errors: [ { message: noLabeledSelect('select') } ] },
    { code: '<HogeSelect />', errors: [ { message: noLabeledSelect('HogeSelect') } ] },
    { code: '<HogeInputFile />', errors: [ { message: noLabeledInput('HogeInputFile') } ] },
    { code: '<HogeCombobox />', errors: [ { message: noLabeledInput('HogeCombobox') } ] },
    { code: '<HogeDatePicker />', errors: [ { message: noLabeledInput('HogeDatePicker') } ] },
    { code: '<RichTextEditor />', errors: [ { message: noLabeledInput('RichTextEditor') } ] },
    { code: '<HogeRichTextEditor />', errors: [ { message: noLabeledInput('HogeRichTextEditor') } ] },
    { code: '<HogeFormControl><Input type="checkbox" /><Input type="checkbox" /></HogeFormControl>', errors: [ { message: invalidPureCheckboxInFormControl('Input') } ] },
    { code: '<HogeFormControl><HogeCheckBox /><Input /></HogeFormControl>', errors: [ { message: invalidMultiInputsInFormControl() } ] },
    { code: '<HogeFormControl><HogeCheckBox /><HogeCheckBox /></HogeFormControl>', errors: [ { message: invalidCheckboxInFormControl('HogeCheckBox') } ] },
    { code: '<HogeFormControl><input type="radio" /></HogeFormControl>', errors: [ { message: invalidPureRadioInFormControl('input') } ] },
    { code: '<HogeFormControl><RadioButton /></HogeFormControl>', errors: [ { message: invalidRadioInFormControl('RadioButton') } ] },
    { code: '<HogeFormControl><HogeRadioButtonPanel /></HogeFormControl>', errors: [ { message: invalidRadioInFormControl('HogeRadioButtonPanel') } ] },
    { code: '<HogeFieldset><HogeCheckBox /><HogeInput /></HogeFieldset>', errors: [ { message: noLabeledInputInFieldset('HogeInput') } ] },
    { code: '<HogeFieldset><HogeCheckBox /><HogeSelect /></HogeFieldset>', errors: [ { message: noLabeledInputInFieldsetWithSelect('HogeSelect') } ] },
    { code: '<FugaSection><HogeInput /></FugaSection>', errors: [ { message: useFormControlInsteadOfSection('HogeInput', 'FugaSection') } ] },
    { code: '<FugaSection><HogeRadioButton /></FugaSection>', errors: [ { message: useFormControlInsteadOfSectionInRadio('HogeRadioButton', 'FugaSection') } ] },
    { code: `const AnyHoge = () => <input />`, errors: [ { message: noLabeledInput('input') } ] },
    { code: '<HogeFieldset role="group"><HogeFormControl /><HogeRadioButton /></HogeFieldset>', errors: [ { message: invalidFieldsetHasRoleGroup('HogeFieldset', 'smarthr-ui/Fieldset') } ] },
    { code: '<fieldset role="group"><HogeFormControl /><HogeRadioButton /></fieldset>', errors: [ { message: prohibitFieldset('fieldset要素') }, { message: invalidFieldsetHasRoleGroup('fieldset', 'fieldset') } ] },
    { code: '<FormControl><HogeFieldset /></FormControl>', errors: [ { message: invalidChildreninFormControl('HogeFieldset') } ] },
    { code: '<FormControl><HogeFormControl /></FormControl>', errors: [ { message: invalidChildreninFormControl('HogeFormControl') } ] },
    { code: '<HogeFormControl role="group"><HogeInput /></HogeFormControl>', errors: [ { message: requireMultiInputInFormControlWithRoleGroup() } ] },
    // 値のない属性や引数のないreturnでも、例外にならない
    { code: '<HogeFormControl role="group"><HogeInput />{() => { return }}</HogeFormControl>', errors: [ { message: requireMultiInputInFormControlWithRoleGroup() } ] },
    { code: '<Stack as><input /></Stack>', errors: [ { message: noLabeledInput('input') } ] },
    { code: '<Stack forwardedAs><input /></Stack>', errors: [ { message: noLabeledInput('input') } ] },
    { code: '<HogeFormControl><HogeRadioButtons /></HogeFormControl>', errors: [ { message: invalidRadioInFormControl('HogeRadioButtons') } ] },
    { code: '<HogeFormControl><HogeCheckBoxes /></HogeFormControl>', errors: [ { message: invalidMultiInputsInFormControl() } ] },
    { code: "<HogeFormControl>{ dateInput ? <DateInput /> : <Input /> }<CheckBox /></HogeFormControl>", errors: [ { message: invalidMultiInputsInFormControl() } ]},
    // 独立した条件式にある入力要素は、同時に描画されうるため複数の入力要素として扱う
    { code: '<HogeFormControl>{ a ? <Input /> : <DateInput /> }{ b ? <Input /> : <DateInput /> }</HogeFormControl>', errors: [ { message: invalidMultiInputsInFormControl() } ]},
    // 複数の入力要素を含んでいるエラーは、入力要素の数に関わらずFormControlごとに1回だけ報告する
    { code: '<HogeFormControl><Input /><DateInput /><Textarea /></HogeFormControl>', errors: [ { message: invalidMultiInputsInFormControl() } ]},
    { code: '<HogeFormControl>{ a ? <Input /> : <DateInput /> }{ b ? <Input /> : <DateInput /> }{ c ? <Input /> : <DateInput /> }</HogeFormControl>', errors: [ { message: invalidMultiInputsInFormControl() } ]},
    { code: '<Stack><HogeFormControl><Input /><DateInput /><Textarea /></HogeFormControl><HogeFormControl><Input /><DateInput /></HogeFormControl></Stack>', errors: [ { message: invalidMultiInputsInFormControl() }, { message: invalidMultiInputsInFormControl() } ]},
    { code: '<HogeFormControl>{ a ? <Input /> : null }{ b ? <DateInput /> : null }</HogeFormControl>', errors: [ { message: invalidMultiInputsInFormControl() } ]},
    { code: '<HogeFormControl>{ a ? <Input /> : null }<div>{ b ? null : <DateInput /> }</div></HogeFormControl>', errors: [ { message: invalidMultiInputsInFormControl() } ]},
    // 同じ条件式の同じ分岐にある入力要素は、同時に描画されるため複数の入力要素として扱う
    { code: '<HogeFormControl>{ a ? <><Input /><DateInput /></> : null }</HogeFormControl>', errors: [ { message: invalidMultiInputsInFormControl() } ]},
    { code: '<HogeFormControl>{ a ? <Input /> : <><DateInput /><Textarea /></> }</HogeFormControl>', errors: [ { message: invalidMultiInputsInFormControl() } ]},
    { code: '<HogeFormControl>{ a ? <Input /> : <div>{ b ? <DateInput /> : null }<Textarea /></div> }</HogeFormControl>', errors: [ { message: invalidMultiInputsInFormControl() } ]},
    { code: '<input title="any"/>', errors: [ { message: noLabeledInput('input') } ] },
    { code: '<select title="any"/>', errors: [ { message: noLabeledSelect('select') } ] },
    { code: '<HogeFormControl role="group"><HogeInput /><HogeSelect /></HogeFormControl>', errors: [ { message: invalidMultiInputsInFormControl() } ] },
  ]
})
