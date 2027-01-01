import { FormControl } from '../../FormGroup'
import { FaMagnifyingGlassIcon } from '../../Icon'
import { Stack } from '../../Layout'
import { Input } from '../client'

import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentPropsWithRef } from 'react'

// HINT: 実際の使い方と同じく、入力要素をFormControlで囲んで検証する
// ラベルを表示するとVRTの見た目が変わるため、VRTに限り、ラベルを視覚的に隠している
// (unrecommendedHideは、通常のストーリーやプロダクトでは基本的に使わない)
const HIDDEN_LABEL = { text: 'ラベル', unrecommendedHide: true }

/**
 * $ pict input.pict
 * disabled error prefix suffix bgColor placeholder width
 * false    true  なし    なし    なし    あり         あり
 * true     false あり    なし    あり    なし         なし
 * true     false なし    あり    なし    なし         あり
 * false    false なし    あり    あり    あり         なし
 * true     true  なし    あり    なし    あり         なし
 * false    true  あり    なし    あり    あり         あり
 * false    true  あり    なし    なし    なし         なし
 *
 * readOnly cases (disabled と readOnly は両立させない)
 * readOnly error prefix suffix bgColor placeholder width
 * true     false なし    なし    なし    なし         なし
 * true     false あり    なし    なし    なし         なし
 * true     false なし    あり    なし    なし         なし
 * true     false なし    なし    あり    なし         なし
 */
const _cases: Array<ComponentPropsWithRef<typeof Input>> = [
  {
    disabled: undefined,
    error: true,
    prefix: undefined,
    suffix: undefined,
    bgColor: undefined,
    placeholder: 'プレースホルダー',
    width: '15em',
  },
  {
    disabled: true,
    error: undefined,
    prefix: <FaMagnifyingGlassIcon alt="検索" />,
    suffix: undefined,
    bgColor: 'BACKGROUND',
    placeholder: undefined,
    width: undefined,
  },
  {
    disabled: true,
    error: undefined,
    prefix: undefined,
    suffix: <FaMagnifyingGlassIcon alt="検索" />,
    bgColor: undefined,
    placeholder: undefined,
    width: '15em',
  },
  {
    disabled: undefined,
    error: undefined,
    prefix: undefined,
    suffix: <FaMagnifyingGlassIcon alt="検索" />,
    bgColor: 'BACKGROUND',
    placeholder: 'プレースホルダー',
    width: undefined,
  },
  {
    disabled: true,
    error: true,
    prefix: undefined,
    suffix: <FaMagnifyingGlassIcon alt="検索" />,
    bgColor: undefined,
    placeholder: 'プレースホルダー',
    width: undefined,
  },
  {
    disabled: undefined,
    error: true,
    prefix: <FaMagnifyingGlassIcon alt="検索" />,
    suffix: undefined,
    bgColor: 'BACKGROUND',
    placeholder: 'プレースホルダー',
    width: '15em',
  },
  {
    disabled: undefined,
    error: true,
    prefix: <FaMagnifyingGlassIcon alt="検索" />,
    suffix: undefined,
    bgColor: undefined,
    placeholder: undefined,
    width: undefined,
  },
  // readOnly cases
  {
    readOnly: true,
    error: undefined,
    prefix: undefined,
    suffix: undefined,
    bgColor: undefined,
    placeholder: undefined,
    width: undefined,
  },
  {
    readOnly: true,
    error: undefined,
    prefix: <FaMagnifyingGlassIcon alt="検索" />,
    suffix: undefined,
    bgColor: undefined,
    placeholder: undefined,
    width: undefined,
  },
  {
    readOnly: true,
    error: undefined,
    prefix: undefined,
    suffix: <FaMagnifyingGlassIcon alt="検索" />,
    bgColor: undefined,
    placeholder: undefined,
    width: undefined,
  },
  {
    readOnly: true,
    error: undefined,
    prefix: undefined,
    suffix: undefined,
    bgColor: 'BACKGROUND',
    placeholder: undefined,
    width: undefined,
  },
]

export default {
  title: 'Components/Input/VRT',
  render: (args) => (
    // HINT: FormControlを内容の幅に縮めると、widthを指定したInputの幅の基準が変わるため、Stackのalignは指定しない
    <Stack>
      {_cases.map((props, i) => (
        <FormControl key={i} label={HIDDEN_LABEL}>
          <Input {...props} {...args} />
        </FormControl>
      ))}
    </Stack>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
} as Meta<typeof Input>

export const VRT = {}

export const VRTHover: StoryObj<typeof Input> = {
  ...VRT,
  parameters: {
    pseudo: {
      focusWithin: ['span:has(> input)'],
    },
  },
}

export const VRTForcedColors = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
