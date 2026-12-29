import { tv } from 'tailwind-variants'

export const classNameGenerator = tv({
  slots: {
    wrapper: [
      'smarthr-ui-FormControl',
      'shr-mx-[unset] shr-border-none shr-p-[unset]',
      'disabled:shr-text-disabled',
      '[&:disabled_.smarthr-ui-FormControl-label_>_span]:shr-text-disabled',
      '[&:disabled_.smarthr-ui-FormControl-exampleMessage]:shr-text-color-inherit',
      '[&:disabled_.smarthr-ui-FormControl-errorMessage-Icon]:shr-text-color-inherit',
      '[&:disabled_.smarthr-ui-FormControl-supplementaryMessage]:shr-text-color-inherit',
      '[&:disabled_.smarthr-ui-Input]:shr-border-default/50 [&:disabled_.smarthr-ui-Input]:shr-bg-white-darken',
    ],
    childrenWrapper: 'smarthr-ui-FormControl-childrenWrapper',
  },
  variants: {
    labelPosition: {
      top: {},
      // HINT: ラベルを入力要素の左に1行で表示する。Stackの縦方向の間隔は横並びでは効かないため、横方向の間隔を指定する
      left: {
        wrapper: 'shr-flex-row shr-items-center shr-gap-x-0.5',
      },
    },
  },
  defaultVariants: {
    labelPosition: 'top',
  },
})
