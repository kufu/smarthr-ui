const rule = require('../rules/a11y-prohibit-interactive-element-in-label')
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

const DETAIL = ' - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-prohibit-interactive-element-in-label'
const COMMON_REASON = ` - label要素の中には、関連付けた入力要素以外の操作可能な要素を設置できません
   - ボタン・入力要素は、HTMLの仕様上、設置できません
   - リンクは、クリックした際の動作が分かりにくくなる、入力要素の名前にリンクの文言が含まれてしまうなど、アクセシビリティの観点から推奨されません`

const formControl = (component, attribute, element) => `${component}の${attribute}属性に、操作可能な要素(${element})を配置することはできません。
${DETAIL}
 - ${attribute}属性の値は、label要素の中に出力されます
${COMMON_REASON}
 - ボタン・リンクなどの操作可能な要素は、${component}の subActionArea属性に配置してください
 - ラベルの補足となる説明は、${component}の helpMessage属性に配置してください`
const fieldset = (component, attribute, element) => `${component}の${attribute}属性に、操作可能な要素(${element})を配置することはできません。
${DETAIL}
 - ${attribute}属性の値は、legend要素の中に出力されます
   - smarthr-ui/Fieldset は、スクリーンリーダー向けのlegend要素と、画面に表示する要素の2箇所に同じ内容を出力するため、操作可能な要素を配置すると、画面に表示されないフォーカスの移動先が出来てしまいます
 - ボタン・リンクなどの操作可能な要素は、${component}の subActionArea属性に配置してください
 - グループの補足となる説明は、${component}の helpMessage属性に配置してください`
const panel = (component, attribute, element) => `${component}の${attribute}属性に、操作可能な要素(${element})を配置することはできません。
${DETAIL}
 - ${attribute}属性の値は、label要素の中に出力されます
${COMMON_REASON}
 - 操作可能な要素は、${component}の外に配置してください`
const checkableTd = (component, element) => `${component}のchildrenに、操作可能な要素(${element})を配置することはできません。
${DETAIL}
 - checkableFor属性を指定した${component}のchildrenは、label要素の中に出力されます
${COMMON_REASON}
 - 操作可能な要素は、checkableFor属性を指定していない別のセルに配置してください`
const labeledInput = (component, element, isLinkAllowed = /Check(B|b)ox$/.test(component) && !/T[dh]Check(B|b)ox$/.test(component)) => `${component}のchildrenに、操作可能な要素(${element})を配置することはできません。
${DETAIL}
 - ${component}のchildrenは、label要素の中に出力されます
${COMMON_REASON}
 - 操作可能な要素は、${component}の外に配置してください${
  isLinkAllowed
    ? `
 - 文中のリンク(a要素・smarthr-ui/TextLinkなど)は、アクセシビリティの観点から推奨されませんが、現時点ではエラーにしていません
   - smarthr-ui/AnchorButton など、ボタンとして表示するリンクは、エラーにします`
    : ''
}`

ruleTester.run('a11y-prohibit-interactive-element-in-label', rule, {
  valid: [
    // 文字列・アイコン・StatusLabelなど、操作できない要素は配置できる
    { code: '<FormControl label="any"><Input /></FormControl>' },
    { code: `<FormControl label={{ text: 'any', icon: <FaAddressBookIcon /> }}><Input /></FormControl>` },
    { code: '<FormControl label={<Text>any</Text>} statusLabels={<StatusLabel>any</StatusLabel>}><Input /></FormControl>' },
    { code: '<Fieldset legend={<Stack as="span">any</Stack>} statusLabels={[<StatusLabel key="a">any</StatusLabel>]}><Any /></Fieldset>' },
    { code: '<Checkbox name="any" onChange={handleChange}>any</Checkbox>' },
    { code: '<RadioButton><Text>any</Text></RadioButton>' },
    { code: '<Switch>{any}</Switch>' },
    { code: '<RadioButtonPanel label="any">any</RadioButtonPanel>' },
    // 対象外の属性・childrenには、操作可能な要素を配置できる
    { code: '<FormControl label="any" subActionArea={<Button>any</Button>} helpMessage={<TextLink href="/">any</TextLink>}><Input /></FormControl>' },
    { code: '<Fieldset legend="any" subActionArea={<Button>any</Button>}><Checkbox>any</Checkbox><Button>any</Button></Fieldset>' },
    { code: '<Any label={<Button>any</Button>} />' },
    { code: '<Checkbox foo={<Button>any</Button>}>any</Checkbox>' },
    // 属性・childrenに直接記述していない要素は、判定できないため対象外
    { code: '<FormControl label={label}><Input /></FormControl>' },
    { code: '<Checkbox>{children}</Checkbox>' },
    // TODO: Tooltipは対象外(https://github.com/kufu/smarthr-ui/issues/7891)
    { code: '<FormControl label={<Cluster>any<Tooltip message="any"><FaCircleInfoIcon /></Tooltip></Cluster>}><Input /></FormControl>' },
    { code: '<RadioButton>any<Tooltip message="any" triggerType="icon"><FaCircleInfoIcon /></Tooltip></RadioButton>' },
    // Tooltipのmessage属性の内容は、label要素の外に出力されるため対象外
    { code: '<FormControl label={<Tooltip message={<TextLink href="/">any</TextLink>}><FaCircleInfoIcon /></Tooltip>}><Input /></FormControl>' },
    { code: '<Checkbox>any<HelpTooltip message={<>any<Button>any</Button></>}><FaCircleInfoIcon /></HelpTooltip></Checkbox>' },
    // Portal(名前の末尾がPortalのコンポーネント)の内容は、label要素の外に出力されるため対象外
    { code: '<Checkbox>any<Portal><Button>any</Button></Portal></Checkbox>' },
    { code: '<FormControl label={<>any<HogePortal><TextLink href="/">any</TextLink></HogePortal></>}><Input /></FormControl>' },
    { code: '<RadioButton>any<Portal onClick={handleClick}>any</Portal></RadioButton>' },
    // 名前空間つきのタグは、ハンドラ属性を指定していても対象外
    { code: '<FormControl label={<UI.Button onClick={handleClick}>any</UI.Button>}><Input /></FormControl>' },
    { code: '<Checkbox><UI.Text onClick={handleClick}>any</UI.Text></Checkbox>' },
    { code: '<UI.FormControl label={<Button>any</Button>}><Input /></UI.FormControl>' },
    // 名前の末尾がSwitchの独自のコンポーネントは、入力要素とは限らないため対象外
    { code: '<HogeSwitch><SegmentedControl options={options} /></HogeSwitch>' },
    // react-router(v5)のSwitchは、ルーティングの定義のため対象外
    { code: '<Switch><Route path="/" element={<LoginForm />} /><Redirect to="/" /></Switch>' },
    { code: '<Switch><Route path="/" render={() => <Button>any</Button>} /></Switch>' },
    { code: '<Switch><PrivateRoute path="/"><NavLink to="/">any</NavLink></PrivateRoute></Switch>' },
    { code: '<Switch>{routes.map((r) => <Route key={r.path} path={r.path} element={<LoginForm />} />)}</Switch>' },
    { code: '<Switch><><Route path="/" element={<LoginForm />} /></></Switch>' },
    { code: '<Switch>{isAdmin && <Route path="/" render={() => <Button>any</Button>} />}</Switch>' },
    { code: '<Switch>{isAdmin ? <Route path="/a" element={<AdminForm />} /> : <Redirect to="/" />}</Switch>' },
    // TODO: Checkboxのchildrenにあるリンクは対象外(https://github.com/kufu/smarthr-ui/issues/7901)
    { code: '<Checkbox name="any" onChange={handleChange}><TextLink href="/">any</TextLink>any</Checkbox>' },
    { code: '<HogeCheckbox>any<a href="/" onClick={handleClick}>any</a></HogeCheckbox>' },
    // 名前がTd・Thで始まっていても、テーブルのセル用のチェックボックスでなければ対象外
    { code: '<TodoCheckbox>any<a href="/">any</a></TodoCheckbox>' },
    { code: '<Checkbox>any<HelpLink href="/">any</HelpLink></Checkbox>' },
    { code: `<Checkbox>{t('any', { link: <TextLink href="/">any</TextLink> })}</Checkbox>` },
    // checkableFor属性を指定していないTdのchildrenは、label要素の中に出力されないため対象外
    { code: '<Td><Button>any</Button></Td>' },
    { code: '<Td checkableFor="any">any<Text>any</Text></Td>' },
    { code: '<Td checkableFor="any" onClick={handleClick}>any</Td>' },
    // TODO: パネルの説明(children)は対象外(https://github.com/kufu/smarthr-ui/issues/7892)
    { code: '<RadioButtonPanel label="any">any<TextLink href="/">any</TextLink></RadioButtonPanel>' },
    { code: '<CheckboxPanel label="any"><Button>any</Button></CheckboxPanel>' },
  ],
  invalid: [
    // FormControlのlabel・statusLabels
    { code: '<FormControl label={<Cluster>any<Button>any</Button></Cluster>}><Input /></FormControl>', errors: [{ message: formControl('FormControl', 'label', 'Button') }] },
    { code: `<HogeFormControl label={{ text: <>any<TextLink href="/">any</TextLink></> }}><Input /></HogeFormControl>`, errors: [{ message: formControl('HogeFormControl', 'label', 'TextLink') }] },
    { code: '<FormControl label={<a href="/">any</a>}><Input /></FormControl>', errors: [{ message: formControl('FormControl', 'label', 'a') }] },
    { code: '<FormControl label="any" statusLabels={<HogeButton>any</HogeButton>}><Input /></FormControl>', errors: [{ message: formControl('FormControl', 'statusLabels', 'HogeButton') }] },
    { code: '<FormControl label={<span onClick={handleClick}>any</span>}><Input /></FormControl>', errors: [{ message: formControl('FormControl', 'label', 'span') }] },
    { code: '<FormControl label={cond ? <RemoteDialogTrigger>any</RemoteDialogTrigger> : "any"}><Input /></FormControl>', errors: [{ message: formControl('FormControl', 'label', 'RemoteDialogTrigger') }] },
    // Tooltipは対象外だが、ハンドラ属性を指定している場合は検知する
    { code: '<FormControl label={<Tooltip message="any" onFocus={handleFocus}><FaCircleInfoIcon /></Tooltip>}><Input /></FormControl>', errors: [{ message: formControl('FormControl', 'label', 'Tooltip') }] },
    // Tooltipのchildrenは、label要素の中に出力されるため検知する(message属性の内容だけが対象外)
    {
      code: '<FormControl label={<Tooltip message={<TextLink href="/">any</TextLink>}><Button>any</Button></Tooltip>}><Input /></FormControl>',
      errors: [{ message: formControl('FormControl', 'label', 'Button') }],
    },
    // Tooltip以外のコンポーネントのmessage属性は、出力先を判定できないため検知する
    { code: '<Checkbox><Any message={<Button>any</Button>} /></Checkbox>', errors: [{ message: labeledInput('Checkbox', 'Button') }] },
    // Portalの外にある要素は検知する
    { code: '<Checkbox><Button>any</Button><Portal><Button>any</Button></Portal></Checkbox>', errors: [{ message: labeledInput('Checkbox', 'Button') }] },
    // Route・Redirectを含まないSwitchは、smarthr-ui/Switchとして検知する
    { code: '<Switch name="any" onChange={handleChange}>any<Button>any</Button></Switch>', errors: [{ message: labeledInput('Switch', 'Button') }] },
    { code: '<Switch>{items.map((item) => <Button key={item.id}>any</Button>)}</Switch>', errors: [{ message: labeledInput('Switch', 'Button') }] },
    // checkableFor属性を指定したTdのchildren
    { code: '<Td checkableFor="any">any<Button>any</Button></Td>', errors: [{ message: checkableTd('Td', 'Button') }] },
    { code: '<HogeTd checkableFor={id}>{cond && <TextLink href="/">any</TextLink>}</HogeTd>', errors: [{ message: checkableTd('HogeTd', 'TextLink') }] },
    { code: '<Td checkableFor="any"><FormControl label="any"><Input /></FormControl></Td>', errors: [{ message: checkableTd('Td', 'FormControl') }] },
    // Fieldsetのlegend・statusLabels
    { code: '<Fieldset legend={<>any<Checkbox>any</Checkbox></>}><Any /></Fieldset>', errors: [{ message: fieldset('Fieldset', 'legend', 'Checkbox') }] },
    { code: `<HogeFieldset legend={{ text: <Cluster>any<Select /></Cluster> }}><Any /></HogeFieldset>`, errors: [{ message: fieldset('HogeFieldset', 'legend', 'Select') }] },
    { code: '<Fieldset legend="any" statusLabels={<a href="/">any</a>}><Any /></Fieldset>', errors: [{ message: fieldset('Fieldset', 'statusLabels', 'a') }] },
    // Checkbox・RadioButton・Switchのchildren
    { code: '<Checkbox name="any" onChange={handleChange}>any<AnchorButton href="/">any</AnchorButton>any</Checkbox>', errors: [{ message: labeledInput('Checkbox', 'AnchorButton') }] },
    // Checkbox以外(RadioButton・Switch・テーブルのセル用のチェックボックス)のchildrenにあるリンクは検知する
    { code: '<RadioButton>any<a href="/">any</a></RadioButton>', errors: [{ message: labeledInput('RadioButton', 'a') }] },
    { code: '<Switch name="any" onChange={handleChange}>any<TextLink href="/">any</TextLink></Switch>', errors: [{ message: labeledInput('Switch', 'TextLink') }] },
    { code: '<TdCheckbox><a href="/">any</a></TdCheckbox>', errors: [{ message: labeledInput('TdCheckbox', 'a') }] },
    { code: '<HogeTdCheckbox><a href="/">any</a></HogeTdCheckbox>', errors: [{ message: labeledInput('HogeTdCheckbox', 'a') }] },
    { code: '<HogeThCheckbox><TextLink href="/">any</TextLink></HogeThCheckbox>', errors: [{ message: labeledInput('HogeThCheckbox', 'TextLink') }] },
    { code: '<RadioButton><TextLink href="/"><Button>any</Button></TextLink></RadioButton>', errors: [{ message: labeledInput('RadioButton', 'TextLink') }] },
    // Checkboxのchildrenにあるリンクは対象外だが、リンクの中にある操作可能な要素は検知する
    { code: '<Checkbox><TextLink href="/"><Button>any</Button></TextLink></Checkbox>', errors: [{ message: labeledInput('Checkbox', 'Button') }] },
    { code: '<RadioButton>{cond && <Button>any</Button>}</RadioButton>', errors: [{ message: labeledInput('RadioButton', 'Button') }] },
    { code: '<Switch><span onClick={handleClick}>any</span></Switch>', errors: [{ message: labeledInput('Switch', 'span') }] },
    { code: '<HogeCheckbox><Cluster as="span">any<Input /></Cluster></HogeCheckbox>', errors: [{ message: labeledInput('HogeCheckbox', 'Input') }] },
    { code: '<TdCheckbox><button type="button">any</button></TdCheckbox>', errors: [{ message: labeledInput('TdCheckbox', 'button') }] },
    { code: '<TdRadioButton><><Button>any</Button></></TdRadioButton>', errors: [{ message: labeledInput('TdRadioButton', 'Button') }] },
    { code: '<Checkbox><Checkbox>any</Checkbox></Checkbox>', errors: [{ message: labeledInput('Checkbox', 'Checkbox') }] },
    // RadioButtonPanel・CheckboxPanelのlabel
    { code: '<RadioButtonPanel label={<>any<Input /></>}>any</RadioButtonPanel>', errors: [{ message: panel('RadioButtonPanel', 'label', 'Input') }] },
    { code: '<CheckboxPanel label={<TextLink href="/">any</TextLink>} />', errors: [{ message: panel('CheckboxPanel', 'label', 'TextLink') }] },
    // 属性を経由している場合(childrenではない)は、その属性の対象として扱わない
    { code: '<Checkbox><Any foo={<Button>any</Button>} /></Checkbox>', errors: [{ message: labeledInput('Checkbox', 'Button') }] },
    // 操作可能な要素が入れ子になっている場合、もっとも外側の要素だけを報告する
    {
      code: '<RadioButtonPanel label={<FormControl label="any"><Select /></FormControl>} />',
      errors: [{ message: panel('RadioButtonPanel', 'label', 'FormControl') }],
    },
    {
      code: '<RadioButtonPanel label={<div>any<Fieldset legend="any"><FormControl label="any"><Select /></FormControl><FormControl label="any"><Input /></FormControl></Fieldset></div>} />',
      errors: [{ message: panel('RadioButtonPanel', 'label', 'Fieldset') }],
    },
    { code: '<Checkbox><span onClick={handleClick}><Button>any</Button></span></Checkbox>', errors: [{ message: labeledInput('Checkbox', 'span') }] },
    { code: '<Checkbox><Button prefix={<a href="/">any</a>}>any</Button></Checkbox>', errors: [{ message: labeledInput('Checkbox', 'Button') }] },
    // 並んでいる操作可能な要素は、それぞれ報告する
    {
      code: '<Checkbox><Button>any</Button><Input /><TextLink href="/">any</TextLink></Checkbox>',
      errors: [{ message: labeledInput('Checkbox', 'Button') }, { message: labeledInput('Checkbox', 'Input') }],
    },
    // 対象の属性・childrenが入れ子になっている場合、もっとも近い対象に対して報告する(内側の対象の問題は、別の問題として報告する)
    {
      code: '<Checkbox><FormControl label={<Button>any</Button>}><Input /></FormControl></Checkbox>',
      errors: [{ message: labeledInput('Checkbox', 'FormControl') }, { message: formControl('FormControl', 'label', 'Button') }],
    },
  ],
})
