const rule = require('../rules/best-practice-for-remote-trigger-dialog')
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
ruleTester.run('best-practice-for-remote-trigger-dialog', rule, {
  valid: [
    { code: '<RemoteDialogTrigger targetId="hoge">open.</RemoteDialogTrigger>' },
    { code: '<StyledRemoteDialogTrigger targetId="fuga">open.</StyledRemoteDialogTrigger>' },
    { code: '<ActionDialog {...args} id="hoge">content.</ActionDialog>' },
    { code: '<FormDialog {...args} id="hoge">content.</FormDialog>' },
    { code: '<MessageDialog {...args} id="hoge">content.</MessageDialog>' },
    { code: '<ModelessDialog {...args} id="hoge">content.</ModelessDialog>' },
    // 属性値にネストした別要素の属性は対象にしない
    { code: '<ActionDialog id="hoge" actionButton={<button id={buttonId}>削除</button>}>content.</ActionDialog>' },
    { code: '<RemoteDialogTrigger targetId="hoge" tooltip={<Any targetId={anyId} />}>open.</RemoteDialogTrigger>' },
    // 前方・後方一致では対象にしない
    { code: '<ControlledActionDialog {...args} id={hoge}>content.</ControlledActionDialog>' },
    { code: '<StyledActionDialog {...args} id={hoge}>content.</StyledActionDialog>' },
    { code: '<ActionDialogContent {...args} id={hoge}>content.</ActionDialogContent>' },
    { code: '<StepFormDialog {...args} id={hoge}>content.</StepFormDialog>' },
  ],
  invalid: [
    { code: '<ActionDialog {...args} id={hoge}>content.</ActionDialog>', errors: [ { message: `ActionDialogのid属性には直接文字列を指定してください。
 - 詳細: https://github.com/kufu/tamatebako/tree/master/packages/eslint-plugin-smarthr/rules/best-practice-for-remote-trigger-dialog
 - 変数などは利用できません（これは関連するTriggerとDialogを検索しやすくするためです）` } ] },
    { code: '<FormDialog {...args} id={hoge}>content.</FormDialog>', errors: [ { message: `FormDialogのid属性には直接文字列を指定してください。
 - 詳細: https://github.com/kufu/tamatebako/tree/master/packages/eslint-plugin-smarthr/rules/best-practice-for-remote-trigger-dialog
 - 変数などは利用できません（これは関連するTriggerとDialogを検索しやすくするためです）` } ] },
    { code: '<MessageDialog {...args} id={hoge}>content.</MessageDialog>', errors: [ { message: `MessageDialogのid属性には直接文字列を指定してください。
 - 詳細: https://github.com/kufu/tamatebako/tree/master/packages/eslint-plugin-smarthr/rules/best-practice-for-remote-trigger-dialog
 - 変数などは利用できません（これは関連するTriggerとDialogを検索しやすくするためです）` } ] },
    { code: '<ModelessDialog {...args} id={hoge}>content.</ModelessDialog>', errors: [ { message: `ModelessDialogのid属性には直接文字列を指定してください。
 - 詳細: https://github.com/kufu/tamatebako/tree/master/packages/eslint-plugin-smarthr/rules/best-practice-for-remote-trigger-dialog
 - 変数などは利用できません（これは関連するTriggerとDialogを検索しやすくするためです）` } ] },
    { code: '<RemoteDialogTrigger targetId={hoge}>open.</RemoteDialogTrigger>', errors: [ { message: `RemoteDialogTriggerのtargetId属性には直接文字列を指定してください。
 - 詳細: https://github.com/kufu/tamatebako/tree/master/packages/eslint-plugin-smarthr/rules/best-practice-for-remote-trigger-dialog
 - 変数などは利用できません（これは関連するTriggerとDialogを検索しやすくするためです）` } ] },
  ]
})
