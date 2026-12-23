const rule = require('../rules/design-system-guideline-table-in-panel')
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

const DETAIL_LINK = `
 - 詳細: https://github.com/kufu/tamatebako/tree/master/packages/eslint-plugin-smarthr/rules/design-system-guideline-table-in-panel`
const CONDITIONAL_HINT = `
 - 前後の要素が条件によって表示されない場合、接する端が変わります。条件に合わせてrounded属性の値を切り替えてください(例: rounded={condition ? 'bottom' : 'all'})`
const errorMessage = ({ table = 'Table', panel = 'Panel', edges, rounded, conditional = false }) =>
  `${table}が${panel}の${edges}に接しているため、${table}の角が${panel}の角丸からはみ出します。${table}にrounded属性を指定してください${DETAIL_LINK}${
    rounded
      ? `
 - 現在の記述の場合、rounded="${rounded}" を指定してください`
      : ''
  }${conditional ? CONDITIONAL_HINT : ''}
 - ${table}がrounded属性を受け取れないコンポーネントの場合、内部のTableにrounded属性を渡せるようにしてください`

ruleTester.run('design-system-guideline-table-in-panel', rule, {
  valid: [
    // rounded属性が指定されている
    { code: `<Panel><Table rounded /></Panel>` },
    { code: `<Panel><Table rounded="all" /></Panel>` },
    { code: `<Panel><Stack>{cond && <Cluster />}<Table rounded={cond ? 'bottom' : 'all'} /></Stack></Panel>` },
    { code: `<Panel><Table {...props} /></Panel>` },
    // Panelの端に接していない
    { code: `<Panel><Heading>title</Heading><Table /><Pagination /></Panel>` },
    { code: `<Panel><Stack><Heading>title</Heading><Table /></Stack><Pagination /></Panel>` },
    // Panelにpadding・overflowが指定されている
    { code: `<Panel padding={1}><Table /></Panel>` },
    { code: `<Panel padding={{ block: 1 }}><Table /></Panel>` },
    { code: `<Panel overflow="auto"><Table /></Panel>` },
    { code: `<Panel {...props}><Table /></Panel>` },
    // classNameで角丸・overflow・paddingが調整されている
    { code: `<Panel className="shr-w-full shr-rounded-b-none"><Table /></Panel>` },
    { code: `<Panel className="shr-overflow-clip"><Table /></Panel>` },
    { code: `<Panel className="shr-p-1"><Table /></Panel>` },
    { code: `<Panel className="md:shr-px-1"><Table /></Panel>` },
    { code: `<Panel className={className}><Table /></Panel>` },
    { code: `<Panel><Stack className="shr-p-1"><Table /></Stack></Panel>` },
    // 端に接するかどうかを判定できない要素が間に存在する
    { code: `<Panel><Cluster><Table /></Cluster></Panel>` },
    { code: `<Panel><div><Table /></div></Panel>` },
    { code: `<Panel><DndContext><Table /></DndContext></Panel>` },
    { code: `<Panel>{items.map((item) => <Table key={item.id} />)}</Panel>` },
    { code: `<Panel header={<Table />}><Any /></Panel>` },
    // Panelではない
    { code: `<TabPanel><Table /></TabPanel>` },
    { code: `<HogeTabPanel><Table /></HogeTabPanel>` },
    { code: `<BaseColumn><Table /></BaseColumn>` },
    { code: `<Stack><Table /></Stack>` },
    { code: `<Table />` },
    // Tableではない
    { code: `<Panel><EmptyTableBody /></Panel>` },
  ],
  invalid: [
    // 上端・下端の両方に接している
    {
      code: `<Panel><Table /></Panel>`,
      errors: [{ message: errorMessage({ edges: '上端・下端', rounded: 'all' }) }],
    },
    {
      code: `<Panel className="shr-w-full"><Scroller><Table /></Scroller></Panel>`,
      errors: [{ message: errorMessage({ edges: '上端・下端', rounded: 'all' }) }],
    },
    {
      code: `<Base><HogeTable /></Base>`,
      errors: [{ message: errorMessage({ table: 'HogeTable', panel: 'Base', edges: '上端・下端', rounded: 'all' }) }],
    },
    {
      code: `<HogePanel><><Table /></></HogePanel>`,
      errors: [{ message: errorMessage({ panel: 'HogePanel', edges: '上端・下端', rounded: 'all' }) }],
    },
    {
      code: `<Panel><HogeProvider><Stack><Table /></Stack></HogeProvider></Panel>`,
      errors: [{ message: errorMessage({ edges: '上端・下端', rounded: 'all' }) }],
    },
    {
      code: `<Panel>{cond && <Table />}</Panel>`,
      errors: [{ message: errorMessage({ edges: '上端・下端', rounded: 'all' }) }],
    },
    {
      code: `<Panel>{cond ? <Table /> : <Empty />}</Panel>`,
      errors: [{ message: errorMessage({ edges: '上端・下端', rounded: 'all' }) }],
    },
    // 下端のみ接している
    {
      code: `<Panel><Heading>title</Heading><Table /></Panel>`,
      errors: [{ message: errorMessage({ edges: '下端', rounded: 'bottom' }) }],
    },
    {
      code: `<Panel><Stack><Cluster /><Scroller><Table /></Scroller></Stack></Panel>`,
      errors: [{ message: errorMessage({ edges: '下端', rounded: 'bottom' }) }],
    },
    // 上端のみ接している
    {
      code: `<Panel><Table /><Pagination /></Panel>`,
      errors: [{ message: errorMessage({ edges: '上端', rounded: 'top' }) }],
    },
    // 前後の要素が条件付きの場合、条件によって接する端が変わる
    {
      code: `<Panel><Stack>{cond && <Cluster />}<Table /></Stack></Panel>`,
      errors: [{ message: errorMessage({ edges: '上端(条件によって)・下端', rounded: 'bottom', conditional: true }) }],
    },
    {
      code: `<Panel><Table />{cond ? <Pagination /> : null}</Panel>`,
      errors: [{ message: errorMessage({ edges: '上端・下端(条件によって)', rounded: 'top', conditional: true }) }],
    },
    {
      code: `<Panel>{a && <Heading>title</Heading>}<Table />{b && <Pagination />}</Panel>`,
      errors: [{ message: errorMessage({ edges: '上端(条件によって)・下端(条件によって)', conditional: true }) }],
    },
    {
      code: `<Panel><Heading>title</Heading><Table />{b && <Pagination />}</Panel>`,
      errors: [{ message: errorMessage({ edges: '下端(条件によって)', conditional: true }) }],
    },
    // 複数のTableが存在する場合、それぞれ判定する
    {
      code: `<Panel><Table /><Table /></Panel>`,
      errors: [
        { message: errorMessage({ edges: '上端', rounded: 'top' }) },
        { message: errorMessage({ edges: '下端', rounded: 'bottom' }) },
      ],
    },
  ],
})
