'use strict'

// RuleTester を node:test で実行するための設定
// HINT: テストは eslint-plugin-smarthr (jest) から移したもの。node --require で読み込み、テストファイル自体は変更しない
const { after, describe, it } = require('node:test')

const { RuleTester } = require('eslint')

RuleTester.describe = describe
RuleTester.it = it
RuleTester.itOnly = it.only
RuleTester.afterAll = after
