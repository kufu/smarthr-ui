const rule = require('../rules/design-system-guideline-prohibit-dialog-button-icon')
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

const ERROR_MESSAGE = `Dialogのボタンテキストにアイコンコンポーネントを含めることはできません。
 - 詳細: https://github.com/kufu/tamatebako/tree/master/packages/eslint-plugin-smarthr/rules/design-system-guideline-prohibit-dialog-button-icon
 - デザインシステムのガイドラインでは、Dialogのボタンはテキストのみとすることが推奨されています
 - アイコンを使用する場合は、ボタンの外側に配置してください`

ruleTester.run('design-system-guideline-prohibit-dialog-button-icon', rule, {
  valid: [
    // ActionDialog: テキストのみ
    { code: `<ActionDialog actionButton="保存" />` },
    { code: `<ActionDialog actionButton={t('save')} />` },
    { code: `<ActionDialog actionButton={actionLabel} />` },

    // FormDialog: テキストのみ
    { code: `<FormDialog actionButton="送信" />` },
    { code: `<FormDialog actionButton={submitText} />` },
    { code: `<FormDialog actionButton={{ text: "送信" }} />` },
    { code: `<FormDialog actionButton={{ text: submitText }} />` },

    // StepFormDialog（ReactNode形式）: テキストのみ
    { code: `<StepFormDialog submitButton="次へ" />` },
    { code: `<StepFormDialog submitButton={nextLabel} />` },

    // StepFormDialog（Object形式）: テキストのみ
    { code: `<StepFormDialog submitButton={{ text: "送信" }} />` },
    { code: `<StepFormDialog submitButton={{ text: submitText }} />` },
    { code: `<StepFormDialog closeButton={{ text: "閉じる" }} />` },
    { code: `<StepFormDialog backButton={{ text: "戻る" }} />` },
    { code: `<StepFormDialog submitButton={{ text: "送信", theme: "primary" }} />` },

    // ボタン属性がない場合は対象外
    { code: `<MessageDialog>message</MessageDialog>` },
    { code: `<ModelessDialog>content</ModelessDialog>` },
    { code: `<CustomDialog title="確認">content</CustomDialog>` },

    // カスタムDialog: テキストのみの場合は許容
    { code: `<CustomDialog actionButton="保存" />` },
    { code: `<ConfirmDialog submitButton={{ text: "確認" }} />` },
  ],
  invalid: [
    // ActionDialog: アイコンを含む
    {
      code: `<ActionDialog actionButton={<><Icon name="check" />保存</>} />`,
      errors: [{ message: ERROR_MESSAGE }]
    },
    {
      code: `<ActionDialog actionButton={<Icon name="check" />} />`,
      errors: [{ message: ERROR_MESSAGE }]
    },
    {
      code: `<ActionDialog actionButton={<FaCheckIcon />} />`,
      errors: [{ message: ERROR_MESSAGE }]
    },

    // FormDialog: アイコンを含む
    {
      code: `<FormDialog actionButton={<><Icon name="send" />送信</>} />`,
      errors: [{ message: ERROR_MESSAGE }]
    },
    {
      code: `<FormDialog actionButton={{ text: <><Icon name="send" />送信</> }} />`,
      errors: [{ message: ERROR_MESSAGE }]
    },
    {
      code: `<FormDialog actionButton={{ text: <Icon name="send" /> }} />`,
      errors: [{ message: ERROR_MESSAGE }]
    },

    // StepFormDialog（ReactNode形式）: アイコンを含む
    {
      code: `<StepFormDialog submitButton={<><Icon name="next" />次へ</>} />`,
      errors: [{ message: ERROR_MESSAGE }]
    },
    {
      code: `<StepFormDialog submitButton={<Icon name="next" />} />`,
      errors: [{ message: ERROR_MESSAGE }]
    },

    // StepFormDialog（Object形式）: アイコンを含む
    {
      code: `<StepFormDialog submitButton={{ text: <><Icon name="send" />送信</> }} />`,
      errors: [{ message: ERROR_MESSAGE }]
    },
    {
      code: `<StepFormDialog submitButton={{ text: <Icon name="send" /> }} />`,
      errors: [{ message: ERROR_MESSAGE }]
    },
    {
      code: `<StepFormDialog closeButton={{ text: <Icon name="close" /> }} />`,
      errors: [{ message: ERROR_MESSAGE }]
    },
    {
      code: `<StepFormDialog backButton={{ text: <><Icon />戻る</> }} />`,
      errors: [{ message: ERROR_MESSAGE }]
    },

    // カスタムDialog: アイコンを含む
    {
      code: `<CustomDialog actionButton={<><Icon name="save" />保存</>} />`,
      errors: [{ message: ERROR_MESSAGE }]
    },
    {
      code: `<ConfirmDialog submitButton={{ text: <Icon name="check" /> }} />`,
      errors: [{ message: ERROR_MESSAGE }]
    },
  ]
})
