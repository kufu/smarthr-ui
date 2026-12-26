const rule = require('../rules/design-system-guideline-prohibit-information-panel-in-white-bg')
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

ruleTester.run('design-system-guideline-prohibit-information-panel-in-white-bg', rule, {
  valid: [
    // InformationPanel単体（Panel外）
    {
      code: '<InformationPanel>情報</InformationPanel>',
    },

    // Panel > Groupbox > InformationPanel
    {
      code: '<Panel><Groupbox><InformationPanel>情報</InformationPanel></Groupbox></Panel>',
    },

    // Stack内
    {
      code: '<Stack><InformationPanel>情報</InformationPanel></Stack>',
    },

    // Cluster内
    {
      code: '<Cluster><InformationPanel>情報</InformationPanel></Cluster>',
    },

    // Panel > Groupbox > div > InformationPanel
    {
      code: '<Panel><Groupbox><div><InformationPanel>情報</InformationPanel></div></Groupbox></Panel>',
    },

    // ActionDialog with contentBgColor="COLUMN"
    {
      code: '<ActionDialog contentBgColor="COLUMN"><InformationPanel>情報</InformationPanel></ActionDialog>',
    },

    // DraggableArea with contentBgColor="COLUMN"
    {
      code: '<DraggableArea contentBgColor="COLUMN"><InformationPanel>情報</InformationPanel></DraggableArea>',
    },

    // FormDialog with contentBgColor="OVER_BACKGROUND"
    {
      code: '<FormDialog contentBgColor="OVER_BACKGROUND"><InformationPanel>情報</InformationPanel></FormDialog>',
    },

    // MessageDialog with contentBgColor="COLUMN"
    {
      code: '<MessageDialog contentBgColor="COLUMN"><InformationPanel>情報</InformationPanel></MessageDialog>',
    },

    // StepFormDialog with contentBgColor="OVER_BACKGROUND"
    {
      code: '<StepFormDialog contentBgColor="OVER_BACKGROUND"><InformationPanel>情報</InformationPanel></StepFormDialog>',
    },

    // Dialog > Groupbox > InformationPanel
    {
      code: '<ActionDialog><Groupbox><InformationPanel>情報</InformationPanel></Groupbox></ActionDialog>',
    },
  ],

  invalid: [
    // DraggableArea直下
    {
      code: '<DraggableArea><InformationPanel>情報</InformationPanel></DraggableArea>',
      errors: [{ messageId: 'inWhiteBg' }],
    },

    // Panel直下
    {
      code: '<Panel><InformationPanel>情報</InformationPanel></Panel>',
      errors: [{ messageId: 'inWhiteBg' }],
    },

    // Panel > div > InformationPanel
    {
      code: '<Panel><div><InformationPanel>情報</InformationPanel></div></Panel>',
      errors: [{ messageId: 'inWhiteBg' }],
    },

    // Panel > Stack > InformationPanel
    {
      code: '<Panel><Stack><InformationPanel>情報</InformationPanel></Stack></Panel>',
      errors: [{ messageId: 'inWhiteBg' }],
    },

    // Panel > Groupbox > Panel > InformationPanel
    {
      code: '<Panel><Groupbox><Panel><InformationPanel>情報</InformationPanel></Panel></Groupbox></Panel>',
      errors: [{ messageId: 'inWhiteBg' }],
    },

    // ActionDialog（contentBgColor未指定）
    {
      code: '<ActionDialog><InformationPanel>情報</InformationPanel></ActionDialog>',
      errors: [{ messageId: 'inWhiteBg' }],
    },

    // FormDialog（contentBgColor="WHITE"）
    {
      code: '<FormDialog contentBgColor="WHITE"><InformationPanel>情報</InformationPanel></FormDialog>',
      errors: [{ messageId: 'inWhiteBg' }],
    },

    // MessageDialog（contentBgColor未指定）
    {
      code: '<MessageDialog><InformationPanel>情報</InformationPanel></MessageDialog>',
      errors: [{ messageId: 'inWhiteBg' }],
    },

    // StepFormDialog（contentBgColor="WHITE"）
    {
      code: '<StepFormDialog contentBgColor="WHITE"><InformationPanel>情報</InformationPanel></StepFormDialog>',
      errors: [{ messageId: 'inWhiteBg' }],
    },

    // ActionDialog > div > InformationPanel（contentBgColor未指定）
    {
      code: '<ActionDialog><div><InformationPanel>情報</InformationPanel></div></ActionDialog>',
      errors: [{ messageId: 'inWhiteBg' }],
    },

    // ネスト: Panel > div > Panel > InformationPanel
    {
      code: '<Panel><div><Panel><InformationPanel>情報</InformationPanel></Panel></div></Panel>',
      errors: [{ messageId: 'inWhiteBg' }],
    },
  ],
})
