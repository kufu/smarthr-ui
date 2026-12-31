const LABELED_INPUTS_REGEX_STR = 'RadioButton(Panel)?(s)?|Check(B|b)ox(es|s)?'
const LABELED_INPUTS_REGEX = new RegExp(`(${LABELED_INPUTS_REGEX_STR})$`)
const FORM_CONTROL_INPUTS_REGEX = new RegExp(`(${LABELED_INPUTS_REGEX_STR}|(Search)?(I|^i)nput(File)?|(T|^t)extarea|(S|^s)elect|Combo(B|b)ox|Picker)$`)
const SEARCH_INPUT_REGEX = /SearchInput$/
const INPUT_REGEX = /(i|I)nput$/
const RADIO_BUTTONS_REGEX = /RadioButton(Panel)?(s)?$/
const CHECKBOX_REGEX = /Check(B|b)ox(s|es)?$/
const SELECT_REGEX = /(S|s)elect(s)?$/
const FROM_CONTROLS_REGEX = /(FormControl|(F|^f)ieldset)$/
const FORM_CONTROL_REGEX = /(FormControl)$/
const FIELDSET_REGEX = /Fieldset$/
const DIALOG_REGEX = /(Dialog(WithTrigger)?|DraggableArea)$/
const SECTIONING_REGEX = /(((A|^a)(rticle|side))|(N|^n)av|(S|^s)ection|^SectioningFragment)$/
const BARE_SECTIONING_TAG_REGEX = /^(article|aside|nav|section)$/
const LAYOUT_COMPONENT_REGEX = /((C(ent|lust)er)|Reel|Stack)$/
const AS_REGEX = /^(as|forwardedAs)$/
const SUFFIX_S_REGEX = /s$/
const az_REGEX = /[a-z]/
const NATIVE_INPUT_REGEX = /^(input|select|textarea)$/
const SIDE_LABEL_MESSAGE_ATTRIBUTES_REGEX = /^(helpMessage|exampleMessage|errorMessages|supplementaryMessage)$/
const DETAIL_URL = 'https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control'

// ラベルを視覚的に非表示にする方法の案内
const hiddenLabelGuide = (component) =>
  `${component}の${component === 'Fieldset' ? 'legend' : 'label'}属性に \`{ text: 'ラベル', unrecommendedHide: true }\` を指定して、ラベルを非表示にしてください(https://smarthr.design/products/components/form-control/)`

const prohibitLabelMessage = (target) => `${target}を直接利用せず、smarthr-ui/FormControlなど、label要素を内包するコンポーネントを利用してください。
 - 詳細: ${DETAIL_URL}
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

// FormControlのlabel属性で、htmlForを明示しているか(明示していない、と断定できない場合もtrueを返す)
const hasExplicitHtmlFor = (openingElement) => {
  const label = openingElement.attributes.find((a) => a.name?.name === 'label')
  const expression = label?.value?.type === 'JSXExpressionContainer' ? label.value.expression : null

  if (!expression) {
    return false
  }

  switch (expression.type) {
    case 'ObjectExpression':
      // HINT: スプレッド構文が含まれる場合は、htmlForが含まれている可能性があるため、明示しているものとして扱う
      return expression.properties.some((prop) => prop.type !== 'Property' || prop.key?.name === 'htmlFor' || prop.key?.value === 'htmlFor')
    case 'Literal':
    case 'TemplateLiteral':
    case 'JSXElement':
    case 'JSXFragment':
      return false
    default:
      // HINT: 変数などは内容を判定できない
      return true
  }
}

// FormControlのlabel属性で、positionに'left'を指定しているか(オブジェクトを直接指定している場合のみ判定する)
const findLeftPositionLabel = (a) =>
  a.name?.name === 'label' &&
  a.value?.type === 'JSXExpressionContainer' &&
  a.value.expression.type === 'ObjectExpression' &&
  a.value.expression.properties.some(
    (prop) => prop.type === 'Property' && (prop.key?.name === 'position' || prop.key?.value === 'position') && prop.value?.value === 'left',
  )
const findSideLabelMessageAttribute = (a) => SIDE_LABEL_MESSAGE_ATTRIBUTES_REGEX.test(a.name?.name)
const FIELDSET_TAGS_REGEX = /^(fieldset|legend)$/

const PROHIBIT_FIELDSET_TAG_MESSAGES = {
  fieldset: (target) => `${target}を直接利用せず、smarthr-ui/Fieldsetを利用してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - 複数の入力要素をグループ化する場合は、smarthr-ui/Fieldset で囲み、グループの名前をlegend属性に指定してください
   - Fieldsetはfieldset要素とlegend要素を内包し、ヘルプメッセージ・エラーメッセージも適切に紐づけます
   - 画面上に表示するタイトルが存在しない場合は、legend属性に \`{ text: 'タイトル', unrecommendedHide: true }\` を指定して、タイトルを非表示にしてください
 - 複数の入力要素をまとめて無効化する目的の場合も、Fieldsetのdisabled属性を利用し、何のグループであるかを伝えるため、legend属性を指定してください
 - フォームを構成しない、項目名と値を並べるだけの表示などの場合は、smarthr-ui/DefinitionList など、内容に適したコンポーネントを利用してください
 - 上記の方法で対応できない場合は、smarthr-uiの開発チームに相談してください`,
  legend: (target) => `${target}を直接利用せず、smarthr-ui/Fieldsetを利用してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-input-in-form-control
 - 入力要素のグループの名前は、smarthr-ui/Fieldset のlegend属性に指定してください
   - Fieldsetはfieldset要素とlegend要素を内包し、legend要素を適切な位置に出力します
   - 画面上に表示するタイトルが存在しない場合は、legend属性に \`{ text: 'タイトル', unrecommendedHide: true }\` を指定して、タイトルを非表示にしてください
 - タイトルの横に表示する要素は、legend要素の中に設置せず、Fieldsetの statusLabels属性（必須などの状態）、subActionArea属性（ボタン・リンクなど）、legend属性の \`{ text: 'タイトル', icon: <XxxIcon /> }\`（アイコン）を利用してください
 - 上記の方法で対応できない場合は、smarthr-uiの開発チームに相談してください`,
}

// 直接利用を禁止する要素
const PROHIBIT_TAGS_REGEX = /^(label|fieldset|legend)$/
const PROHIBIT_TAG_MESSAGES = { ...PROHIBIT_FIELDSET_TAG_MESSAGES, label: prohibitLabelMessage }

// as、forwardedAs属性でlabel、fieldset、legendを指定している属性を探す
const findAsProhibitTag = (a) => AS_REGEX.test(a.name?.name) && PROHIBIT_TAGS_REGEX.test(a.value?.value)

const IGNORE_INPUT_CHECK_PARENT_TYPE = /^(Program|ExportNamedDeclaration)$/

// HINT: 値のない属性（<FormControl role>）は value が null になる
const findRoleGroup = (a) => a.name?.name === 'role' && a.value?.value === 'group'
const findAsSectioning = (a) => AS_REGEX.test(a.name?.name) && BARE_SECTIONING_TAG_REGEX.test(a.value?.value)

const SCHEMA = [
  {
    type: 'object',
    properties: {
      additionalInputComponents: { type: 'array', items: { type: 'string' }, default: [] },
      additionalMultiInputComponents: { type: 'array', items: { type: 'string' }, default: [] },
    },
    additionalProperties: false,
  }
]

/**
 * @type {import('@typescript-eslint/utils').TSESLint.RuleModule<''>}
 */
module.exports = {
  meta: {
    type: 'problem',
    schema: SCHEMA,
  },
  create(context) {
    const option = context.options[0] || {}
    const additionalInputComponents = option.additionalInputComponents?.length > 0 ? new RegExp(`(${option.additionalInputComponents.join('|')})`) : null
    const additionalMultiInputComponents = option.additionalMultiInputComponents?.length > 0 ? new RegExp(`(${option.additionalMultiInputComponents.join('|')})`) : null

    const checkAdditionalInputComponents = (name) => additionalInputComponents && additionalInputComponents.test(name)
    const checkAdditionalMultiInputComponents = (name) => additionalMultiInputComponents && additionalMultiInputComponents.test(name)

    let formControls = []
    // HINT: FormControl系コンポーネントごとに、内包する入力要素が通過した条件式(三項演算子)の分岐を保持する
    // 同じ条件式の異なる分岐にある入力要素同士は、同時に描画されないため複数の入力要素として扱わない
    const conditionalBranchesInFormControls = new Map()
    let checkboxFormControls = []
    // HINT: 複数の入力要素を含んでいるエラーは、入力要素の数に関わらずFormControl系コンポーネントごとに1回だけ報告する
    const reportedMultiInputFormControls = new Set()

    // 2つの入力要素が、同じ条件式の異なる分岐(consequentとalternate)にあるかを判定する
    // HINT: 独立した条件式({a ? <Input /> : null}{b ? <Input /> : null})や、同じ分岐内の入力要素は同時に描画されうる
    const isExclusiveBranches = (branchesA, branchesB) =>
      branchesA.some((a) => a.branch !== 'test' && branchesB.some((b) => b.branch !== 'test' && a.node === b.node && a.branch !== b.branch))

    return {
      // styled-componentsでのfieldset、legend要素の利用(styled.fieldset`...`、styled.fieldset.attrs(...)`...`)
      'MemberExpression[object.name="styled"]': (node) => {
        const tag = node.property.name

        if (!node.computed && FIELDSET_TAGS_REGEX.test(tag)) {
          context.report({ node, message: PROHIBIT_FIELDSET_TAG_MESSAGES[tag](`${tag}要素(styled.${tag})`) })
        }
      },
      // styled-componentsでのfieldset、legend要素の利用(styled('fieldset')`...`)
      'CallExpression[callee.name="styled"]': (node) => {
        const tag = node.arguments[0]?.value

        if (FIELDSET_TAGS_REGEX.test(tag)) {
          context.report({ node, message: PROHIBIT_FIELDSET_TAG_MESSAGES[tag](`${tag}要素(styled('${tag}'))`) })
        }
      },
      JSXOpeningElement: (node) => {
        const nodeName = node.name.name || '';

        // label、fieldset、legend要素の直接利用(as、forwardedAs属性での指定を含む)
        if (PROHIBIT_TAGS_REGEX.test(nodeName)) {
          context.report({ node, message: PROHIBIT_TAG_MESSAGES[nodeName](`${nodeName}要素`) })
        } else {
          const asProhibitTag = node.attributes.find(findAsProhibitTag)

          if (asProhibitTag) {
            const tag = asProhibitTag.value.value

            context.report({ node, message: PROHIBIT_TAG_MESSAGES[tag](`${tag}要素(<${nodeName} ${asProhibitTag.name.name}="${tag}">)`) })
          }
        }

        const isFormControlInput = FORM_CONTROL_INPUTS_REGEX.test(nodeName)
        const isAdditionalMultiInput = checkAdditionalMultiInputComponents(nodeName)
        let conditionalExpressions = []

        if (isFormControlInput || isAdditionalMultiInput || checkAdditionalInputComponents(nodeName)) {
          let isInMap = false

          // HINT: 検索ボックスの場合、UIの関係上labelを設定出来ないことが多い & smarthr-ui/SearchInputはa11y対策してあるため無視
          if (SEARCH_INPUT_REGEX.test(nodeName)) {
            return
          }

          const isPureInput = INPUT_REGEX.test(nodeName)
          let isPseudoLabel = false
          let isTypeRadio = false
          let isTypeCheck = false

          if (isFormControlInput) {
            for (const i of node.attributes) {
              if (i.name) {
                // HINT: aria-label, aria-labelledbyが設定されている場合は疑似ラベルが設定されているため許容する
                // id属性が設定されているだけでは、ラベルと紐づいているとは判断しない(label要素の直接利用は禁止しているため)
                switch (i.name.name) {
                  case 'aria-label':
                  case 'aria-labelledby':
                    isPseudoLabel = true
                    break
                  case 'type':
                    switch (i.value?.value) {
                      case 'radio':
                        isTypeRadio = true
                        break
                      case 'checkbox':
                        isTypeCheck = true
                        break
                      case 'hidden':
                        // HINT: hiddenの場合はラベルなしを許容するため、breakではなくreturnで処理終了させる
                        return
                    }

                    break
                }
              }
            }
          }

          const isPreMultiple = isAdditionalMultiInput || isFormControlInput && SUFFIX_S_REGEX.test(nodeName)
          const isRadio = (isPureInput && isTypeRadio) || RADIO_BUTTONS_REGEX.test(nodeName)
          const isCheckbox = !isRadio && (isPureInput && isTypeCheck || CHECKBOX_REGEX.test(nodeName))

          const wrapComponentName = isRadio ? 'Fieldset' : 'FormControl'
          // HINT: searchで直前に処理したnode。条件式のどの分岐から辿ってきたかの判定に利用する
          let child = node.parent
          const search = (n) => {
            switch (n.type) {
              case 'JSXElement': {
                const openingElement = n.openingElement
                const name = openingElement.name.name

                if (name) {
                  if (FROM_CONTROLS_REGEX.test(name)) {
                    const hit = formControls.includes(n)
                    let conditionalHit = false

                    if (!hit) {
                      formControls.push(n)


                      if (isCheckbox) {
                        checkboxFormControls.push(n)
                      }
                    }

                    // HINT: 既に検知済みの入力要素すべてと排他的な分岐にある場合のみ、複数の入力要素として扱わない
                    const conditionalBranches = conditionalBranchesInFormControls.get(n)

                    if (conditionalBranches) {
                      conditionalHit = conditionalBranches.every((branches) => isExclusiveBranches(branches, conditionalExpressions))
                      conditionalBranches.push(conditionalExpressions)
                    } else {
                      conditionalBranchesInFormControls.set(n, [conditionalExpressions])
                    }

                    const isMultiInput = isPreMultiple || hit || isInMap
                    const matcherFormControl = name.match(FORM_CONTROL_REGEX)

                    if (matcherFormControl) {
                      if (isRadio || isCheckbox && (isInMap || hit && checkboxFormControls.includes(n))) {
                        const convertComp = isRadio ? 'smarthr-ui/RadioButton、smarthr-ui/RadioButtonPanel' : 'smarthr-ui/Checkbox'

                        context.report({
                          node: n,
                          message: `${name} が ${nodeName} を含んでいます。smarthr-ui/${matcherFormControl[1]} を smarthr-ui/Fieldset に変更し、正しくグルーピングされるように修正してください。
 - 詳細: ${DETAIL_URL}${isRadio ? `
 - Fieldsetで同じname属性のラジオボタン全てを囲むことで正しくグループ化され、適切なタイトル・説明を追加出来ます` : ''}${isPureInput ? `
 - ${nodeName}は${convertComp}に変更してください。${convertComp}はlabel要素を内包しています` : ''}`,
                        });
                      } else if (isMultiInput && !conditionalHit && !reportedMultiInputFormControls.has(n)) {
                        reportedMultiInputFormControls.add(n)
                        context.report({
                          node: n,
                          message: `${name} が複数の入力要素を含んでいます。ラベルと入力要素の紐づけが正しく行われない可能性があるため、以下の方法のいずれかで修正してください。
 - 詳細: ${DETAIL_URL}
 - 方法1: 郵便番号や電話番号など、本来一つの概念の入力要素を分割して複数の入力要素にしている場合、一つの入力要素にまとめることを検討してください
   - コピーアンドペーストがしやすくなる、ブラウザの自動補完などがより適切に反映されるなど多大なメリットがあります
 - 方法2: ${name}をsmarthr-ui/Fieldset、もしくはそれを拡張したコンポーネントに変更した上で、入力要素を一つずつsmarthr-ui/FormControlで囲むようにマークアップを変更してください
   - 画面上に表示するラベルが存在しない場合でも、必ずその入力要素は何であるか、どんな値を入力すればいいのか？を伝えるため、ラベルの設定は必須です。
     - この場合、${hiddenLabelGuide('FormControl')}
 - 方法3: ${name} が smarthr-ui/${matcherFormControl[1]}、もしくはそれを拡張しているコンポーネントではない場合、名称を ${FROM_CONTROLS_REGEX} にマッチしないものに変更してください`,
                        });
                      } else if (NATIVE_INPUT_REGEX.test(nodeName) && !isPseudoLabel && !hasExplicitHtmlFor(openingElement)) {
                        context.report({
                          node,
                          message: `${name} のラベルは、${nodeName}要素と自動では紐づきません。以下の方法のいずれかで修正してください。
 - 詳細: ${DETAIL_URL}
 - 方法1: ${nodeName}要素を、smarthr-ui/Input、smarthr-ui/Select、smarthr-ui/Textarea など、smarthr-uiの入力要素に変更してください
   - smarthr-ui/FormControl は、smarthr-uiの入力要素とラベル・ヘルプメッセージ・エラーメッセージを自動で紐づけます
 - 方法2: ${name} のlabel属性に \`{ text: 'ラベル', htmlFor: 'id' }\` を指定し、${nodeName}要素のid属性に同じ文字列を指定してください。この文字列はhtml内で一意である必要があります
   - この場合、ヘルプメッセージ・エラーメッセージは自動では紐づきません。必要に応じて ${nodeName}要素のaria-describedby属性などを指定してください`,
                        })
                      }
                    // HINT: 何らかの方法でラベルが設定されている場合、無視する
                    } else if (!isRadio && !isCheckbox && !isPseudoLabel) {
                      const isSelect = nodeName.match(SELECT_REGEX)

                      context.report({
                        node: n,
                        message: `${name} が ラベルを持たない入力要素(${nodeName})を含んでいます。入力要素が何であるかを正しく伝えるため、以下の方法のいずれかで修正してください。
 - 詳細: ${DETAIL_URL}
 - 方法1: ${name} を smarthr-ui/FormControl、もしくはそれを拡張したコンポーネントに変更してください
   - 画面上に表示するラベルが存在しない場合でも、必ずその入力要素は何であるか、どんな値を入力すればいいのか？を伝えるため、ラベルの設定は必須です。
     - この場合、${hiddenLabelGuide('FormControl')}
 - 方法2: ${nodeName} がlabel要素を含むコンポーネントである場合、名称を${FORM_CONTROL_REGEX}にマッチするものに変更してください
   - smarthr-ui/FormControl はlabel要素を内包しています
 - 方法3: ${nodeName} がRadioButton、もしくはCheckboxを表すコンポーネントの場合、名称を${LABELED_INPUTS_REGEX}にマッチするものに変更してください
   - smarthr-ui/RadioButton、smarthr-ui/RadioButtonPanel、smarthr-ui/Checkbox はlabel要素を内包しています
 - 方法4: ${name} が smarthr-ui/Fieldset、もしくはそれを拡張しているコンポーネントではない場合、名称を ${FIELDSET_REGEX} にマッチしないものに変更してください`,
                      });
                    }

                    return
                  } else {
                    const isSection = SECTIONING_REGEX.test(name)
                    const layoutSectionAttribute = !isSection && LAYOUT_COMPONENT_REGEX.test(name) && openingElement.attributes.find(findAsSectioning)

                    if (isSection || layoutSectionAttribute) {
                      // HINT: smarthr-ui/Checkboxはlabelを単独で持つため、FormControl系でラップをする必要はない
                      // HINT: 擬似的にラベルが設定されている場合、無視する
                      if (!isCheckbox && !isPseudoLabel) {
                        const actualName = isSection ? name : `<${name} ${layoutSectionAttribute.name.name}="${layoutSectionAttribute.value.value}">`
                        const isSelect = !isRadio && SELECT_REGEX.test(nodeName)

                        context.report({
                          node,
                          message: `${nodeName}は${actualName}より先に、smarthr-ui/${wrapComponentName}が入力要素を囲むようマークアップを以下のいずれかの方法で変更してください。
 - 詳細: ${DETAIL_URL}
 - 方法1: ${actualName} を${wrapComponentName}、もしくはそれを拡張したコンポーネントに変更してください
   - ${actualName} 内のHeading要素は${wrapComponentName}のtitle属性に変更してください
 - 方法2: ${actualName} と ${nodeName} の間に ${wrapComponentName} が存在するようにマークアップを変更してください
   - 画面上に表示するラベルが存在しない場合でも、必ずその入力要素は何であるか、どんな値を入力すればいいのか？を伝えるため、ラベルの設定は必須です。
     - この場合、${hiddenLabelGuide(wrapComponentName)}`,
                        });
                      }

                      return
                    }
                  }
                }

                break
              }
              case 'ConditionalExpression': {
                // HINT: 入力要素が条件式のどの部分(test, consequent, alternate)にあるかを保持する
                conditionalExpressions.push({
                  node: n,
                  branch: n.consequent === child ? 'consequent' : n.alternate === child ? 'alternate' : 'test',
                })
                break
              }
              case 'VariableDeclarator': {
                if (n.parent.parent?.type && IGNORE_INPUT_CHECK_PARENT_TYPE.test(n.parent.parent.type)) {
                  const name = n.id.name

                  // 入力要素系コンポーネントの拡張なので対象外
                  if (FORM_CONTROL_INPUTS_REGEX.test(name) || checkAdditionalMultiInputComponents(name) || checkAdditionalInputComponents(name)) {
                    return
                  }
                }

                break
              }
              case 'FunctionDeclaration': {
                if (IGNORE_INPUT_CHECK_PARENT_TYPE.test(n.parent.type)) {
                  const name = n.id.name

                  // 入力要素系コンポーネントの拡張なので対象外
                  if (FORM_CONTROL_INPUTS_REGEX.test(name) || checkAdditionalMultiInputComponents(name) || checkAdditionalInputComponents(name)) {
                    return
                  }
                }
              }
              case 'Program': {
                // HINT: smarthr-ui/Checkboxはlabelを単独で持つため、FormControl系でラップをする必要はない
                // HINT: 擬似的にラベルが設定されている場合、無視する
                if (!isCheckbox && !isPseudoLabel) {
                  const isSelect = !isRadio && SELECT_REGEX.test(nodeName)

                  context.report({
                    node,
                    message: `${nodeName} を、smarthr-ui/${wrapComponentName} もしくはそれを拡張したコンポーネントが囲むようマークアップを変更してください。
 - 詳細: ${DETAIL_URL}
 - ${wrapComponentName}で入力要素を囲むことでラベルと入力要素が適切に紐づき、操作性が高まります${isRadio ? `
 - FieldsetでRadioButtonを囲むことでグループ化された入力要素に対して適切なタイトル・説明を追加出来ます` : `
   - 画面上に表示するラベルが存在しない場合でも、必ずその入力要素は何であるか、どんな値を入力すればいいのか？を伝えるため、ラベルの設定は必須です。
     - この場合、${hiddenLabelGuide(wrapComponentName)}`}
 - ${nodeName}が入力要素とラベル・タイトル・説明など含む概念を表示するコンポーネントの場合、コンポーネント名を${FROM_CONTROLS_REGEX}とマッチするように修正してください
 - ${nodeName}が入力要素自体を表現するコンポーネントの一部である場合、ルートとなるコンポーネントの名称を${FORM_CONTROL_INPUTS_REGEX}とマッチするように修正してください`,
                  });
                }

                return
              }
              case 'CallExpression':
                if (n.callee.property?.name === 'map') {
                  isInMap = true
                }

                break
            }

            child = n

            return search(n.parent)
          }

          return search(node.parent.parent)
        }

        const formControlMatcher = nodeName.match(FROM_CONTROLS_REGEX)

        if (formControlMatcher) {
          const isRoleGroup = node.attributes.find(findRoleGroup)

          // ラベルを入力要素の左に表示するFormControlは、ラベルと入力要素だけを並べる用途を想定している
          if (FORM_CONTROL_REGEX.test(nodeName) && node.attributes.some(findLeftPositionLabel)) {
            const messageAttributes = node.attributes.filter(findSideLabelMessageAttribute).map((a) => a.name.name)

            if (messageAttributes.length > 0) {
              context.report({
                node,
                message: `${nodeName} のlabel属性に \`position: 'left'\` を指定した場合、${messageAttributes.join('、')}属性は利用できません。
 - 詳細: ${DETAIL_URL}
 - ラベルを入力要素の左に表示するレイアウトは、ラベルと入力要素だけを並べる用途を想定しており、ヘルプメッセージ・エラーメッセージなどの表示位置は調整されません
 - 方法1: label属性の \`position: 'left'\` を削除し、ラベルを入力要素の上に表示してください
 - 方法2: ラベルを入力要素の左に表示したまま、ヘルプメッセージ・エラーメッセージなどを表示する必要がある場合は、smarthr-uiの開発チームに相談してください`,
              })
            }
          }

          if (!FORM_CONTROL_REGEX.test(nodeName) && isRoleGroup) {
            const component = formControlMatcher[1]
            const actualComponent = az_REGEX.test(component[0]) ? component : `smarthr-ui/${component}`

            context.report({
              node,
              message: `${nodeName}に 'role="group" が設定されています。${actualComponent} をつかってマークアップする場合、'role="group"' は不要です
 - 詳細: ${DETAIL_URL}
 - ${nodeName} が ${actualComponent}、もしくはそれを拡張しているコンポーネントではない場合、名称を ${FROM_CONTROLS_REGEX} にマッチしないものに変更してください`,
            });

            return
          }

          const searchParent = (n) => {
            switch (n.type) {
              case 'JSXElement': {
                const name = n.openingElement.name.name || ''

                // Fieldset > Dialog > Fieldset のようにDialogを挟んだFormControl系のネストは許容する(Portalで実際にはネストしていないため)
                if (DIALOG_REGEX.test(name)) {
                  return
                }

                const matcher = name.match(FROM_CONTROLS_REGEX)
                if (matcher) {
                  // FormControl > FormControl や FormControl > Fieldset のように複数のFormControl系コンポーネントがネストしてしまっているためエラーにする
                  // Fieldset > Fieldset や Fieldset > FormControl のようにFieldsetが親の場合は許容する
                  if (FORM_CONTROL_REGEX.test(name)) {
                    context.report({
                      node: n,
                      message: `${name} が、${nodeName} を子要素として持っており、マークアップとして正しくない状態になっています。以下のいずれかの方法で修正を試みてください。
 - 詳細: ${DETAIL_URL}
 - 方法1: 親要素である${name}をsmarthr-ui/${matcher[1]}、もしくはそれを拡張していないコンポーネントでマークアップしてください
   - ${matcher[1]}ではなく、smarthr-ui/Fieldset、もしくはsmarthr-ui/Section + smarthr-ui/Heading などでのマークアップを検討してください
 - 方法2: 親要素である${name}がsmarthr-ui/${matcher[1]}を拡張したコンポーネントではない場合、コンポーネント名を${FORM_CONTROL_REGEX}と一致しない名称に変更してください`,
                    });
                  }

                  return
                }

                break
              }
              case 'Program': {
                return
              }
            }

            return searchParent(n.parent)
          }

          searchParent(node.parent.parent)

          if (!node.selfClosing && isRoleGroup && FORM_CONTROL_REGEX.test(nodeName)) {
            const searchChildren = (n, count = 0) => {
              // HINT: 引数のないreturn（return;）などは、子要素が存在しない
              if (!n) {
                return count
              }

              switch (n.type) {
                case 'BinaryExpression':
                case 'Identifier':
                case 'JSXEmptyExpression':
                case 'JSXText':
                case 'Literal':
                case 'VariableDeclaration':
                  // これ以上childrenが存在しないため終了
                  return count
                case 'JSXAttribute':
                  return n.value ? searchChildren(n.value, count) : count
                case 'LogicalExpression':
                  return searchChildren(n.right, count)
                case 'ArrowFunctionExpression':
                  return searchChildren(n.body, count)
                case 'MemberExpression':
                  return searchChildren(n.property, count)
                case 'ReturnStatement':
                case 'UnaryExpression':
                  return searchChildren(n.argument, count)
                case 'ChainExpression':
                case 'JSXExpressionContainer':
                  return searchChildren(n.expression, count)
                case 'BlockStatement': {
                  return forInSearchChildren(n.body, count)
                }
                case 'ConditionalExpression': {
                  const conCount = searchChildren(n.consequent, count)

                  if (conCount > 1) {
                    return conCount
                  }

                  const altCount = searchChildren(n.alternate, count)

                  return conCount > altCount ? conCount : altCount
                }
                case 'CallExpression': {
                  const nextCount = forInSearchChildren(n.arguments, count)

                  if (nextCount > count && n.callee.property?.name === 'map') {
                    return Infinity
                  }

                  return nextCount
                }
                case 'JSXFragment':
                  break
                case 'JSXElement': {
                  const name = n.openingElement.name.name || ''

                  if (FIELDSET_REGEX.test(name) || checkAdditionalMultiInputComponents(name)) {
                    // 複数inputが存在する可能性のあるコンポーネントなので無限カウントとする
                    return Infinity
                  }

                  let nextCount = forInSearchChildren(n.openingElement.attributes, count)

                  if (nextCount > 1) {
                    return nextCount
                  }

                  if (
                    FORM_CONTROL_INPUTS_REGEX.test(name) ||
                    FORM_CONTROL_REGEX.test(name) ||
                    checkAdditionalInputComponents(name)
                  ) {
                    nextCount = nextCount + 1
                  }

                  if (nextCount > count) {
                    return nextCount
                  }

                  break
                }
              }

              return n.children ? forInSearchChildren(n.children, count) : count
            }

            const forInSearchChildren = (ary, initCount) => {
              let r = initCount

              for (const i in ary) {
                r += searchChildren(ary[i])

                if (r > 1) {
                  break
                }
              }

              return r
            }

            const result = forInSearchChildren(node.parent.children, 0)

            if (result < 2) {
              context.report({
                node,
                message: `${nodeName}内に入力要素が2個以上存在しないため、'role="group"'を削除してください。'role="group"'は複数の入力要素を一つのグループとして扱うための属性です。
 - 詳細: ${DETAIL_URL}
 - ${nodeName}内に2つ以上の入力要素が存在する場合、入力要素を含むコンポーネント名全てを${FORM_CONTROL_INPUTS_REGEX}、もしくは${FROM_CONTROLS_REGEX}にマッチする名称に変更してください`,
              });
            }
          }
        }
      },
    }
  },
}
module.exports.schema = SCHEMA
