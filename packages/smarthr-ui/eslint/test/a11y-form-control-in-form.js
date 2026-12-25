const rule = require('../rules/a11y-form-control-in-form')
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
const generateErrorText = (elementName) => `${elementName}をform要素で囲むようにマークアップしてください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-form-control-in-form
 - form要素で囲むことでスクリーンリーダーに入力フォームであることが正しく伝わる、入力要素にfocusした状態でEnterを押せばsubmitできる、inputのpattern属性を利用できるなどのメリットがあります
 - 以下のいずれかの方法で修正をおこなってください
   - 方法1: form要素で ${elementName} を囲んでください。smarthr-ui/ActionDialogを利用している場合、smarthr-ui/FormDialogに置き換えてください
   - 方法2: ${elementName} がコンポーネント内の一要素であり、かつその親コンポーネントがFormControl、もしくはFieldsetを表現するものである場合、親コンポーネント名を "/(Fieldset|FormControl)(s)?$/" とマッチするものに変更してください`

ruleTester.run('a11y-form-control-in-form', rule, {
  valid: [
    { code: '<input />' },
    // as, forwardedAsに値がない場合も、例外にならない
    { code: '<form><div as><FormControl /></div></form>' },
    { code: '<form><Stack forwardedAs><FormControl /></Stack></form>' },
    { code: '<Select />' },
    { code: '<form><FormControl /></form>' },
    { code: '<HogeFormGroup />' },
    { code: '<Form><fieldset /></Form>' },
    { code: '<StyledForm><AnyFieldset /></StyledForm>' },
    { code: 'const HogeFormControl = <><AnyFormControl /></>' },
    { code: 'const HogeFieldset = <><AnyFieldset /></>' },
  ],
  invalid: [
    { code: '<FormControl />', errors: [ { message: generateErrorText('FormControl') } ] },
    { code: '<div as><FormControl /></div>', errors: [ { message: generateErrorText('FormControl') } ] },
    { code: '<HogeFormGroup><FormControl /></HogeFormGroup>', errors: [ { message: generateErrorText('FormControl') } ] },
    { code: '<fieldset />', errors: [ { message: generateErrorText('fieldset') } ] },
    { code: '<AnyFieldset />', errors: [ { message: generateErrorText('AnyFieldset') } ] },
    { code: 'const Hoge = <><AnyFormControl /></>', errors: [ { message: generateErrorText('AnyFormControl') } ] },
  ]
})
